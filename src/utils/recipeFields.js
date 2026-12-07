export const MEAL_TYPES = Object.freeze([
  'Breakfast',
  'Lunch',
  'Dinner',
  'Snack',
  'Dessert',
]);

export const SERVINGS_MIN = 1;
export const SERVINGS_MAX = 12;
export const DEFAULT_SERVINGS = 4;

const TITLE_MIN_LENGTH = 3;

export function clampServings(value) {
  if (value == null || value === '') {
    return DEFAULT_SERVINGS;
  }

  const parsed = Math.round(Number(value));

  if (!Number.isFinite(parsed)) {
    return DEFAULT_SERVINGS;
  }

  return Math.min(SERVINGS_MAX, Math.max(SERVINGS_MIN, parsed));
}

export function readServings(value) {
  if (value == null || value === '') {
    return null;
  }

  return clampServings(value);
}

export function normalizeMealType(value) {
  const mealType = String(value ?? '').trim();
  return MEAL_TYPES.includes(mealType) ? mealType : '';
}

export function validateRecipeForm(form) {
  const errors = {};
  const title = String(form.title ?? '').trim();
  const chef = String(form.chef ?? '').trim();
  const cuisine = String(form.cuisine ?? '').trim();
  const duration = String(form.durationMinutes ?? '').trim();
  const calories = String(form.caloriesPerServing ?? '').trim();

  if (!title) {
    errors.title = 'Title is required.';
  } else if (title.length < TITLE_MIN_LENGTH) {
    errors.title = `Title must be at least ${TITLE_MIN_LENGTH} characters.`;
  }

  if (!chef) {
    errors.chef = 'Chef is required.';
  }

  if (!cuisine) {
    errors.cuisine = 'Cuisine is required.';
  }

  if (!normalizeMealType(form.mealType)) {
    errors.mealType = 'Choose a meal type.';
  }

  if (!duration) {
    errors.durationMinutes = 'Prep time is required.';
  } else if (!/^\d+$/.test(duration) || Number(duration) < 1) {
    errors.durationMinutes = 'Enter prep time as a whole number of minutes.';
  }

  if (calories && !/^\d+$/.test(calories)) {
    errors.caloriesPerServing = 'Calories must be a whole number.';
  }

  return errors;
}

export function toRecipePayload(form) {
  const calories = String(form.caloriesPerServing ?? '').trim();

  return {
    title: String(form.title ?? '').trim(),
    chef: String(form.chef ?? '').trim(),
    cuisine: String(form.cuisine ?? '').trim(),
    durationMinutes: Number(form.durationMinutes),
    caloriesPerServing: calories ? Number(calories) : 0,
    imageUrl: String(form.imageUrl ?? '').trim(),
    mealType: normalizeMealType(form.mealType),
    servings: clampServings(form.servings),
    vegetarian: Boolean(form.vegetarian),
  };
}
