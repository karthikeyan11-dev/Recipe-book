import { useRecipe } from "../useStore";
import { useState } from "react";
import { type Recipe } from "../useStore.ts";

const RecipeApp = () => {
  const { recipes, addRecipe, removeRecipe } = useRecipe();
  const [name, setName] = useState<string>("");
  const [ingredients, setIngredients] = useState<string>("");
  const [instructions, setInstructions] = useState<string>("");
  const [editingrecipe, setEditingRecipe] = useState<Recipe | null>(null);

    const handleAddRecipe = () => {
        if(name.trim() === '' || ingredients.trim() === '' || instructions.trim() === ''){
            return;
        }

        addRecipe({
            id: Date.now(),
            name,
            ingredients: ingredients.split(',').map(ingredients => ingredients.trim()),
            instructions,
        })

        setName('');
        setIngredients('');
        setInstructions('');
    }

    const handleEditRecipe = (recipe: Recipe) => {
        setEditingRecipe(recipe)
        setName(recipe.name)
        setIngredients(recipe.ingredients.join(', '))
        setInstructions(recipe.instructions)
    }

    const handleUpdateRecipe = () => {
        if(name.trim() === '' || ingredients.trim() === '' || instructions.trim() === ''){
            return;
        }

        if(editingrecipe){
            removeRecipe(editingrecipe.id)

            addRecipe({
                id: Date.now(),
                name,
                ingredients: ingredients.split(',').map(ingredients => ingredients.trim()),
                instructions,
            })
            setEditingRecipe(null)
        }
        setName('')
        setIngredients('')
        setInstructions('')
        
    }

    const handleCancelEdit = () => {
        setEditingRecipe(null)
        setName('')
        setIngredients('')
        setInstructions('')

    }


  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100">
      <div className="bg-white p-6 rounded-lg w-full max-w-2xl">
        <h1 className="text-3xl font-bold mb-6 text-center text green-800">
          Recipe Book
        </h1>

        <div className="space-y-4 mb-6">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Recipe Name"
            className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 fous:ring-green-500"
          />
        </div>
        <div className="space-y-4 mb-6">
          <input
            type="text"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="Ingredients (comma seperated)"
            className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 fous:ring-green-500"
          />
        </div>
        <div className="space-y-4 mb-6">
          <textarea
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            placeholder="Insrtructions"
            className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 fous:ring-green-500"
          />
        </div>

        <div className="flex justify-between">
          {editingrecipe ? (
            <>
              <button
                onClick={handleUpdateRecipe}
                className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              >
                UpdateRecipe
              </button>

              <button
                onClick={handleCancelEdit}
                className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleAddRecipe}
                className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              >
                Add Recipe
              </button>
            </>
          )}
        </div>

        <ul className="space-y-4">
          {recipes.map((recipe) => (
            <li
              key={recipe.id}
              className="p-4 bg-green-50 rounded-lg shadow-sm"
            >
              <h2 className="text-xl font-semibold text-green-800 mb-2">
                {recipe.name}
              </h2>

              <p className="text-gray-700 mb-2">
                <strong>Ingredients : </strong>
                {recipe.ingredients.join(", ")}
              </p>

              <div className="flex justify-between">
                <button
                  onClick={() => handleEditRecipe(recipe)}
                  className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                >
                  Edit
                </button>

                <button
                  onClick={() => removeRecipe(recipe.id)}
                  className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RecipeApp;

