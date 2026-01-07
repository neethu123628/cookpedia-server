const recipes = require("../models/recipeModel")

// get all recipes
exports.getAllRecipesController = async(req,res)=>{
    console.log("Inside getAllRecipesController");
    try{
        const allRecipes = await recipes.find()
        res.status(200).json(allRecipes)

    }catch(err){
        res.status(500).json(err)

    }
    
}

// get a particular recipes
exports.getARecipesController = async(req,res)=>{
    console.log("Inside getARecipesController");
    // get dynamic values from URL
    const {id}=req.params
    try{
        const recipeDetails = await recipes.findById({_id:id})
        res.status(200).json(recipeDetails)

    }catch(err){
        res.status(500).json(err)

    }
    
}

// related recipe
exports.relatedRecipeController = async(req,res)=>{
    console.log("Inside relatedRecipeController");
    // get query data
    const cuisine = req.query.cuisine
    try{
        const relatedRecipes = await recipes.find({cuisine})
        res.status(200).json(relatedRecipes)

    }catch(err){
     res.status(500).json(err)
    }
    
}

// add Recipe 
exports.addRecipeController = async(req,res)=>{
    console.log('inside addRecipeController');
    // 1.get data from req body 
    const{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType}=req.body

    // 2. check recipe already in data base
    try{const exsistingRecipe = await recipes.findOne({name})
    if(exsistingRecipe){
        //  4. else  recipe already exist...
res.status(406).json("Recipe Already Exist!!!")

    }else{
// 3. if recipe not in model , then insert the recipe 
const newRecipe = new recipes({name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType})
await newRecipe.save()
res.status(200).json(newRecipe)
    }

    }catch(err){
    res.status(500).json(err)
    }
}

// edit Recipe 
exports.updateRecipeController = async(req,res)=>{
    console.log('inside updateRecipeController');
    // 1.get data from req body 
    const{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType}=req.body
    const{id}=req.params

    // 2. check recipe already in data base
    try{
    
const updateRecipe = await recipes.findByIdAndUpdate({_id:id},{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType},{new:true}) 
// await newRecipe.save()
res.status(200).json(updateRecipe)
    

    }catch(err){
    res.status(500).json(err)
    }
}

// delete Recipe 
exports.deleteRecipeController = async(req,res)=>{
    console.log('inside deleteRecipeController');
    // 1.get data from req body 
    const{id}=req.params
    try{
       const removeRecipe = await recipes.findByIdAndDelete({_id:id}) 
     res.status(200).json(removeRecipe)
    }catch(err){
    res.status(500).json(err)
    }
}




