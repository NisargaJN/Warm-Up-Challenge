const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const peopleStepper = {
  count: 1,
  el: $('#people-count'),
  update() {
    this.el.textContent = this.count;
  }
};

$('#people-minus').addEventListener('click', () => {
  if (peopleStepper.count > 1) {
    peopleStepper.count--;
    peopleStepper.update();
  }
});

$('#people-plus').addEventListener('click', () => {
  if (peopleStepper.count < 12) {
    peopleStepper.count++;
    peopleStepper.update();
  }
});

function validateForm() {
  const day = $('#day-select').value;
  const budget = $('#budget-select').value;
  $('#generate-btn').disabled = !(day && budget);
}

$('#day-select').addEventListener('change', validateForm);
$('#budget-select').addEventListener('change', validateForm);

function getSelectedTags() {
  const tags = [];
  $$('.chip input:checked').forEach((el) => tags.push(el.value));
  return tags;
}

function filterRecipes(mealType, tags) {
  let pool = RECIPES[mealType];
  if (tags.length > 0) {
    const filtered = pool.filter((r) => tags.some((t) => r.tags.includes(t)));
    if (filtered.length > 0) pool = filtered;
  }
  return pool;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function scaleRecipe(recipe, people) {
  return recipe.ingredients.map((ing) => ({
    ...ing,
    qty: ing.qty * people,
    price: +(ing.price * people).toFixed(2)
  }));
}

function aggregateGroceries(meals) {
  const map = {};
  for (const meal of meals) {
    for (const ing of meal.scaledIngredients) {
      const key = ing.item;
      if (map[key]) {
        map[key].qty += ing.qty;
        map[key].price += ing.price;
      } else {
        map[key] = { ...ing };
      }
    }
  }
  return Object.values(map);
}

function renderMealCard(mealType, recipe, scaledIngredients) {
  const prefix = mealType;
  $(`#${prefix}-name`).textContent = recipe.name;
  $(`#${prefix}-time`).textContent = `Prep: ${recipe.prepTime} min`;
  $(`#${prefix}-calories`).textContent = `${recipe.calories * peopleStepper.count} cal`;

  const list = $(`#${prefix}-ingredients`);
  list.innerHTML = scaledIngredients
    .map((ing) => `<li>${ing.qty} ${ing.unit} ${ing.item}</li>`)
    .join('');

  const subSection = $(`#${prefix}-substitutions`);
  const subs = scaledIngredients
    .filter((ing) => SUBSTITUTIONS[ing.item])
    .map((ing) => {
      const options = SUBSTITUTIONS[ing.item];
      return `
        <div class="substitution-item">
          <span class="original">${ing.item}</span>
          <span class="arrow">→</span>
          <span class="replacement">${options[0]}</span>
          <span style="color:var(--text-secondary);font-size:0.75rem;margin-left:4px">
            (also: ${options.slice(1).join(', ')})
          </span>
        </div>`;
    });

  if (subs.length > 0) {
    subSection.classList.remove('hidden');
    subSection.innerHTML = `<h4>Substitutions</h4>${subs.join('')}`;
  } else {
    subSection.classList.add('hidden');
  }
}

function renderGroceryList(groceries) {
  const total = groceries.reduce((s, g) => s + g.price, 0);
  $('#grocery-list').innerHTML = groceries
    .sort((a, b) => b.price - a.price)
    .map(
      (g) => `
      <div class="grocery-item">
        <span class="item-name">${g.item}</span>
        <span class="item-qty">${g.qty} ${g.unit}</span>
        <span class="item-price">$${g.price.toFixed(2)}</span>
      </div>`
    )
    .join('');
  $('#grocery-total').innerHTML = `<span>Total</span><span>$${total.toFixed(2)}</span>`;
  return total;
}

function renderBudget(totalCost) {
  const tier = BUDGET_TIERS[$('#budget-select').value];
  const maxBudget = tier.maxPerDay;
  const pct = Math.min((totalCost / maxBudget) * 100, 100);
  const ratio = totalCost / maxBudget;

  let status, statusClass;
  if (ratio <= 0.8) {
    status = `Within budget — $${(maxBudget - totalCost).toFixed(2)} remaining`;
    statusClass = 'within';
  } else if (ratio <= 1) {
    status = `Close to limit — only $${(maxBudget - totalCost).toFixed(2)} left`;
    statusClass = 'near';
  } else {
    status = `Over budget by $${(totalCost - maxBudget).toFixed(2)}`;
    statusClass = 'over';
  }

  $('#budget-status').className = `budget-status ${statusClass}`;
  $('#budget-status').textContent = status;

  const bar = $('#budget-bar');
  bar.className = `budget-bar ${statusClass}`;
  bar.style.width = `${pct}%`;

  const day = $('#day-select').value;
  $('#budget-details').innerHTML = `
    <div><strong>Day:</strong> ${day.charAt(0).toUpperCase() + day.slice(1)}</div>
    <div><strong>Budget tier:</strong> ${tier.label} ($${maxBudget}/day)</div>
    <div><strong>Estimated cost:</strong> $${totalCost.toFixed(2)}</div>
    <div><strong>People served:</strong> ${peopleStepper.count}</div>
  `;
}

function generatePlan() {
  const tags = getSelectedTags();
  const breakfast = pickRandom(filterRecipes('breakfast', tags));
  const lunch = pickRandom(filterRecipes('lunch', tags));
  const dinner = pickRandom(filterRecipes('dinner', tags));

  const meals = [
    { recipe: breakfast, scaled: scaleRecipe(breakfast, peopleStepper.count) },
    { recipe: lunch, scaled: scaleRecipe(lunch, peopleStepper.count) },
    { recipe: dinner, scaled: scaleRecipe(dinner, peopleStepper.count) }
  ];

  renderMealCard('breakfast', meals[0].recipe, meals[0].scaled);
  renderMealCard('lunch', meals[1].recipe, meals[1].scaled);
  renderMealCard('dinner', meals[2].recipe, meals[2].scaled);

  const groceries = aggregateGroceries(meals.map((m) => ({ scaledIngredients: m.scaled })));
  const totalCost = renderGroceryList(groceries);
  renderBudget(totalCost);

  $('#input-section').classList.add('hidden');
  $('#results-section').classList.remove('hidden');

  const day = $('#day-select').value;
  $('#results-title').textContent = `${day.charAt(0).toUpperCase() + day.slice(1)} Meal Plan`;
}

$('#generate-btn').addEventListener('click', generatePlan);

$('#regenerate-btn').addEventListener('click', () => {
  $('#results-section').classList.add('hidden');
  $('#input-section').classList.remove('hidden');
});
