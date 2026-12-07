import { apiRequest } from './client';
import { clampServings, normalizeMealType, readServings } from '../utils/recipeFields';

function toNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function normalizeRecipe(recipe) {
  if (!recipe || typeof recipe !== 'object') {
    return null;
  }

  return {
    id: String(recipe.id),
    title: String(recipe.title ?? '').trim(),
    chef: String(recipe.chef ?? '').trim() || 'Unknown chef',
    cuisine: String(recipe.cuisine ?? '').trim() || 'Other',
    durationMinutes: toNumber(recipe.durationMinutes),
    caloriesPerServing: toNumber(recipe.caloriesPerServing),
    imageUrl: String(recipe.imageUrl ?? '').trim(),
    favorite: Boolean(recipe.favorite),
    mealType: normalizeMealType(recipe.mealType),
    servings: readServings(recipe.servings),
    vegetarian: Boolean(recipe.vegetarian),
  };
}

const FALLBACK_IMAGE_URL =
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80';

function toImageUrl(value) {
  const imageUrl = String(value ?? '').trim();
  return imageUrl || FALLBACK_IMAGE_URL;
}

function toPayload(recipe) {
  return {
    title: recipe.title,
    chef: recipe.chef,
    cuisine: recipe.cuisine,
    durationMinutes: toNumber(recipe.durationMinutes),
    caloriesPerServing: toNumber(recipe.caloriesPerServing),
    imageUrl: toImageUrl(recipe.imageUrl),
    favorite: Boolean(recipe.favorite),
    mealType: normalizeMealType(recipe.mealType),
    servings: clampServings(recipe.servings),
    vegetarian: Boolean(recipe.vegetarian),
  };
}

export async function fetchRecipes() {
  const data = await apiRequest('/recipes');
  const list = Array.isArray(data) ? data : [];
  return list.map(normalizeRecipe).filter(Boolean);
}

export async function fetchRecipe(id) {
  const data = await apiRequest(`/recipes/${encodeURIComponent(id)}`);
  return normalizeRecipe(data);
}

export async function createRecipe(recipe) {
  const data = await apiRequest('/recipes', {
    method: 'POST',
    body: toPayload({ ...recipe, favorite: false }),
  });
  return normalizeRecipe(data);
}

export async function updateRecipe(id, recipe) {
  const data = await apiRequest(`/recipes/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: toPayload(recipe),
  });
  return normalizeRecipe(data);
}

export async function patchRecipe(id, changes) {
  const data = await apiRequest(`/recipes/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: changes,
  });
  return normalizeRecipe(data);
}

export async function deleteRecipe(id) {
  await apiRequest(`/recipes/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}
