var recipes = [
    {
        image: 'images/Lasagna Bolognese.jpg',
        alt: 'Lasagna Bolognese',
        rating_value: '4.9',
        reviews: '478 reviews',
        prepT: 30,
        cookT: 90,
        servings: 4,
        difficulty: 'Intermediate',
        cuisine: 'Italian',
        name: 'Lasagna Bolognese',
        desc: 'Layered Italian pasta with rich meat sauce and béchamel',
        ingredients_list: ['12 lasagna sheets', '500g ground beef', '400g canned tomatoes', '1 onion, diced', '2 carrots, diced', '500ml béchamel sauce', '200g mozzarella, grated', '100g parmesan cheese', 'Fresh basil'],
        instructions_list: ['Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.', 'Cook lasagna sheets according to package directions. Drain and set aside.', 'Preheat oven to 180°C (350°F).', 'In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.', 'Top final layer with béchamel, mozzarella, and parmesan cheese.', 'Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving.'],
        Calories: '680 kcal',
        Protein: '42g',
        Carbohydrates: '58g',
        Fat: '28g',
        Fiber: '6g',
        Sodium: '920mg',
        chefs_tips: ['Make bolognese sauce a day ahead for better flavor', "Don't skip the resting time after baking", 'Use fresh pasta sheets for best texture', 'Freeze leftovers in individual portions'],
    },
    
    {
        image: 'images/BBQ Pulled Pork.jpg',
        alt: 'BBQ Pulled Pork',
        rating_value: '4.8',
        reviews: '342 reviews',
        prepT: 15,
        cookT: 360,
        servings: 6,
        difficulty: 'Intermediate',
        cuisine: 'American',
        name: 'BBQ Pulled Pork',
        desc: 'Slow-cooked tender pork with smoky barbecue sauce',
        ingredients_list: ['1.5kg pork shoulder', '250ml BBQ sauce', '2 tablespoons brown sugar', '1 tablespoon smoked paprika', '1 teaspoon garlic powder', '1 onion, sliced', '100ml apple cider vinegar', '6 burger buns', 'Salt and pepper'],
        instructions_list: ['Mix brown sugar, paprika, garlic powder, salt and pepper.', 'Rub the seasoning mixture over the pork shoulder.', 'Place sliced onions and pork into a slow cooker.', 'Add apple cider vinegar and cook on low for 6 hours or until fork-tender.', 'Shred the pork using two forks and mix with BBQ sauce.', 'Serve on toasted burger buns with coleslaw.'],
        Calories: '620 kcal',
        Protein: '46g',
        Carbohydrates: '48g',
        Fat: '26g',
        Fiber: '3g',
        Sodium: '980mg',
        chefs_tips: ['Cook slowly for the most tender texture', 'Let the pork rest before shredding', 'Use homemade BBQ sauce for extra flavor', 'Serve with crunchy coleslaw'],
    },

    {
        image: 'images/Beef Tacos.jpg',
        alt: 'Beef Tacos',
        rating_value: '4.7',
        reviews: '412 reviews',
        prepT: 15,
        cookT: 20,
        servings: 4,
        difficulty: 'Easy',
        cuisine: 'Mexican',
        name: 'Beef Tacos',
        desc: 'Flavorful seasoned beef tacos with fresh and colorful toppings',
        ingredients_list: ['500g ground beef', '8 taco shells', '1 onion, diced', '2 cloves garlic, minced', '2 tablespoons taco seasoning', '100g cheddar cheese', '2 tomatoes, diced', 'Shredded lettuce', 'Sour cream', '1 lime'],
        instructions_list: ['Heat a skillet over medium heat and cook the onion and garlic.', 'Add ground beef and cook until fully browned.', 'Stir in taco seasoning and a little water. Simmer for 5 minutes.', 'Warm the taco shells according to package directions.', 'Fill each taco with beef, lettuce, tomatoes and cheese.', 'Top with sour cream and a squeeze of lime.'],
        Calories: '480 kcal',
        Protein: '30g',
        Carbohydrates: '36g',
        Fat: '24g',
        Fiber: '5g',
        Sodium: '760mg',
        chefs_tips: ['Warm the taco shells before filling', 'Use freshly grated cheese', 'Add jalapeños for extra heat', 'Serve immediately to keep the shells crispy'],
    },

    {
        image: 'images/Caprese Sandwich.jpg',
        alt: 'Caprese Sandwich',
        rating_value: '4.6',
        reviews: '198 reviews',
        prepT: 10,
        cookT: 5,
        servings: 2,
        difficulty: 'Easy',
        cuisine: 'Italian',
        name: 'Caprese Sandwich',
        desc: 'Fresh mozzarella, juicy tomatoes and basil on toasted ciabatta',
        ingredients_list: ['2 ciabatta rolls', '150g fresh mozzarella', '2 ripe tomatoes', 'Fresh basil leaves', '2 tablespoons olive oil', '1 tablespoon balsamic glaze', 'Salt and black pepper'],
        instructions_list: ['Slice the ciabatta rolls in half.', 'Lightly brush the bread with olive oil and toast until golden.', 'Slice the mozzarella and tomatoes.', 'Layer mozzarella, tomatoes and basil onto the bread.', 'Drizzle with balsamic glaze and season with salt and pepper.', 'Close the sandwiches and serve immediately.'],
        Calories: '460 kcal',
        Protein: '20g',
        Carbohydrates: '45g',
        Fat: '22g',
        Fiber: '4g',
        Sodium: '640mg',
        chefs_tips: ['Use ripe tomatoes for the best flavor', 'Choose fresh mozzarella instead of processed cheese', 'Toast the bread to prevent sogginess'],
    },

    {
        image: 'images/Chicken Stir-Fry.jpg',
        alt: 'Chicken Stir-Fry',
        rating_value: '4.7',
        reviews: '287 reviews',
        prepT: 15,
        cookT: 15,
        servings: 4,
        difficulty: 'Easy',
        cuisine: 'Asian',
        name: 'Chicken Stir-Fry',
        desc: 'Tender chicken and colorful vegetables tossed in a savory Asian sauce',
        ingredients_list: ['500g chicken breast, sliced', '1 red bell pepper', '1 green bell pepper', '1 carrot, sliced', '200g broccoli', '3 tablespoons soy sauce', '2 tablespoons sesame oil', '3 cloves garlic, minced', '1 tablespoon grated ginger', '300g cooked rice'],
        instructions_list: ['Slice the chicken and vegetables into bite-sized pieces.', 'Heat sesame oil in a large wok or skillet.', 'Cook the chicken over high heat until fully cooked, then remove it from the pan.', 'Add garlic, ginger and vegetables. Stir-fry for 4-5 minutes.', 'Return the chicken to the pan and add soy sauce.', 'Toss everything together and serve over cooked rice.'],
        Calories: '410 kcal',
        Protein: '36g',
        Carbohydrates: '39g',
        Fat: '12g',
        Fiber: '5g',
        Sodium: '780mg',
        chefs_tips: ['Prepare all ingredients before heating the wok', 'Use high heat for authentic stir-fry flavor', 'Avoid overcrowding the pan', 'Keep the vegetables slightly crunchy'],
    },

    {
        image: 'images/Chicken Tikka Masala.jpg',
        alt: 'Chicken Tikka Masala',
        rating_value: '4.7',
        reviews: '389 reviews',
        prepT: 20,
        cookT: 30,
        servings: 4,
        difficulty: 'Intermediate',
        cuisine: 'Asian',
        name: 'Chicken Tikka Masala',
        desc: 'Rich and creamy Indian curry with tender chicken pieces',
        ingredients_list: ['600g chicken breast, cubed', '150g plain yogurt', '3 tablespoons tikka masala paste', '1 onion, diced', '3 cloves garlic, minced', '1 tablespoon grated ginger', '400g crushed tomatoes', '200ml coconut cream', '2 tablespoons vegetable oil', 'Fresh coriander'],
        instructions_list: ['Combine chicken, yogurt and half of the tikka masala paste. Marinate for at least 15 minutes.', 'Heat oil in a large pan and cook the chicken until browned.', 'Remove the chicken and sauté onion, garlic and ginger.', 'Add the remaining tikka masala paste and crushed tomatoes. Simmer for 10 minutes.', 'Stir in coconut cream and return the chicken to the sauce.', 'Simmer until the chicken is fully cooked and the sauce thickens. Garnish with coriander.'],
        Calories: '520 kcal',
        Protein: '40g',
        Carbohydrates: '18g',
        Fat: '33g',
        Fiber: '4g',
        Sodium: '820mg',
        chefs_tips: ['Marinate chicken overnight for deeper flavor', 'Use full-fat coconut cream for richest sauce', 'Adjust spice level by varying the tikka paste amount', 'Serve with naan bread and basmati rice'],
    },

    {
        image: 'images/Classic Beef Burger.jpg',
        alt: 'Classic Beef Burger',
        rating_value: '4.8',
        reviews: '526 reviews',
        prepT: 15,
        cookT: 15,
        servings: 4,
        difficulty: 'Easy',
        cuisine: 'American',
        name: 'Classic Beef Burger',
        desc: 'Juicy beef patties with melted cheese and classic burger toppings',
        ingredients_list: ['600g ground beef', '4 brioche burger buns', '4 slices cheddar cheese', '1 tomato, sliced', '1 red onion, sliced', 'Lettuce leaves', 'Pickles', '4 tablespoons burger sauce', 'Salt and black pepper'],
        instructions_list: ['Divide the ground beef into four equal portions and shape into patties.', 'Season both sides with salt and pepper.', 'Heat a grill or skillet over medium-high heat.', 'Cook the patties until they reach an internal temperature of 71°C.', 'Place cheddar cheese on each patty during the final minute of cooking.', 'Toast the buns and assemble with burger sauce, lettuce, beef, tomato, onion and pickles.'],
        Calories: '690 kcal',
        Protein: '43g',
        Carbohydrates: '43g',
        Fat: '38g',
        Fiber: '3g',
        Sodium: '960mg',
        chefs_tips: ['Use ground beef with around 20% fat for juicy burgers', 'Do not press down on the patties while cooking', 'Toast the buns for better texture', 'Let the patties rest briefly before serving'],
    },

    {
        image: 'images/Creamy Spaghetti Carbonara.jpg',
        alt: 'Creamy Spaghetti Carbonara',
        rating_value: '4.9',
        reviews: '467 reviews',
        prepT: 10,
        cookT: 20,
        servings: 4,
        difficulty: 'Intermediate',
        cuisine: 'Italian',
        name: 'Creamy Spaghetti Carbonara',
        desc: 'Classic Italian pasta with a silky egg and parmesan sauce',
        ingredients_list: ['400g spaghetti', '200g pancetta, diced', '4 egg yolks', '2 whole eggs', '100g parmesan cheese, grated', 'Freshly ground black pepper', 'Salt', 'Reserved pasta water'],
        instructions_list: ['Cook spaghetti in salted boiling water until al dente.', 'Fry the pancetta in a skillet until golden and crispy.', 'Whisk egg yolks, whole eggs, parmesan and black pepper in a bowl.', 'Drain the pasta, reserving one cup of pasta water.', 'Add the hot pasta to the pancetta and remove the skillet from direct heat.', 'Gradually toss in the egg mixture and pasta water, stirring constantly over gentle heat until the sauce is creamy and reaches 71°C.', 'Serve immediately with extra parmesan and black pepper.'],
        Calories: '710 kcal',
        Protein: '33g',
        Carbohydrates: '76g',
        Fat: '30g',
        Fiber: '4g',
        Sodium: '890mg',
        chefs_tips: ['Avoid high heat when adding the eggs to prevent scrambling', 'Reserve pasta water to adjust sauce consistency', 'Use freshly grated parmesan cheese', 'Traditional carbonara does not require cream'],
    },

    {
        image: 'images/French Onion Soup.jpg',
        alt: 'French Onion Soup',
        rating_value: '4.7',
        reviews: '231 reviews',
        prepT: 15,
        cookT: 60,
        servings: 4,
        difficulty: 'Intermediate',
        cuisine: 'French',
        name: 'French Onion Soup',
        desc: 'Rich caramelized onion soup topped with toasted bread and melted cheese',
        ingredients_list: ['6 large onions, sliced', '3 tablespoons butter', '1 tablespoon olive oil', '1 liter beef stock', '2 cloves garlic, minced', '1 tablespoon flour', '1 teaspoon fresh thyme', '4 slices baguette', '150g Gruyère cheese', 'Salt and black pepper'],
        instructions_list: ['Melt butter and olive oil in a large pot.', 'Add sliced onions and cook slowly for 35-40 minutes until deeply caramelized.', 'Stir in garlic and flour and cook for 2 minutes.', 'Add beef stock and thyme. Simmer for 15-20 minutes.', 'Ladle the soup into oven-safe bowls and top with baguette slices and grated cheese.', 'Place under the broiler until the cheese is melted and golden.'],
        Calories: '380 kcal',
        Protein: '17g',
        Carbohydrates: '35g',
        Fat: '19g',
        Fiber: '4g',
        Sodium: '940mg',
        chefs_tips: ['Do not rush the onion caramelization process', 'Use good-quality beef stock', 'Gruyère cheese provides the traditional flavor', 'Serve in oven-safe bowls'],
    },

    {
        image: 'images/Greek Moussaka.jpg',
        alt: 'Greek Moussaka',
        rating_value: '4.8',
        reviews: '306 reviews',
        prepT: 35,
        cookT: 75,
        servings: 6,
        difficulty: 'Intermediate',
        cuisine: 'Greek',
        name: 'Greek Moussaka',
        desc: 'Traditional Greek layered eggplant casserole with spiced meat and creamy béchamel',
        ingredients_list: ['3 large eggplants', '500g ground lamb', '1 onion, diced', '3 cloves garlic, minced', '400g crushed tomatoes', '1 teaspoon cinnamon', '500ml béchamel sauce', '100g parmesan cheese', '3 tablespoons olive oil', 'Salt and black pepper'],
        instructions_list: ['Slice the eggplants and lightly season with salt.', 'Brush eggplant slices with olive oil and bake until softened.', 'Cook ground lamb with onion and garlic until browned.', 'Add crushed tomatoes, cinnamon, salt and pepper. Simmer for 20 minutes.', 'Layer eggplant and meat sauce in a baking dish.', 'Cover with béchamel sauce and sprinkle with parmesan cheese.', 'Bake at 180°C for 40 minutes until golden. Let rest before serving.'],
        Calories: '590 kcal',
        Protein: '32g',
        Carbohydrates: '28g',
        Fat: '39g',
        Fiber: '7g',
        Sodium: '810mg',
        chefs_tips: ['Salt the eggplants before cooking to remove excess moisture', 'Add cinnamon for authentic Greek flavor', 'Roast the eggplant instead of frying for a lighter dish', 'Let the moussaka rest before slicing'],
    },

    {
        image: 'images/Honey Garlic Salmon.jpg',
        alt: 'Honey Garlic Salmon',
        rating_value: '4.8',
        reviews: '354 reviews',
        prepT: 10,
        cookT: 15,
        servings: 2,
        difficulty: 'Easy',
        cuisine: 'Seafood',
        name: 'Honey Garlic Salmon',
        desc: 'Pan-seared salmon glazed with a sweet and savory honey garlic sauce',
        ingredients_list: ['2 salmon fillets', '3 tablespoons honey', '3 cloves garlic, minced', '2 tablespoons soy sauce', '1 tablespoon lemon juice', '1 tablespoon olive oil', 'Salt and black pepper', 'Fresh parsley'],
        instructions_list: ['Pat the salmon fillets dry and season with salt and pepper.', 'Mix honey, garlic, soy sauce and lemon juice in a small bowl.', 'Heat olive oil in a skillet over medium-high heat.', 'Sear the salmon skin-side down for 4-5 minutes.', 'Flip the salmon and pour the honey garlic sauce into the skillet.', 'Cook until the salmon reaches 63°C and the sauce becomes thick and glossy. Garnish with parsley.'],
        Calories: '450 kcal',
        Protein: '36g',
        Carbohydrates: '24g',
        Fat: '24g',
        Fiber: '1g',
        Sodium: '690mg',
        chefs_tips: ['Pat the salmon dry for a crispy skin', 'Avoid overcooking the salmon', 'Reduce the heat after adding honey to prevent burning', 'Serve with steamed vegetables or rice'],
    },

    {
        image: 'images/Pad Thai.jpg',
        alt: 'Pad Thai',
        rating_value: '4.8',
        reviews: '395 reviews',
        prepT: 20,
        cookT: 15,
        servings: 4,
        difficulty: 'Intermediate',
        cuisine: 'Asian',
        name: 'Pad Thai',
        desc: 'Traditional Thai stir-fried rice noodles with tangy tamarind sauce',
        ingredients_list: ['300g rice noodles', '300g shrimp, peeled', '2 eggs', '3 tablespoons tamarind paste', '2 tablespoons fish sauce', '2 tablespoons brown sugar', '2 cloves garlic, minced', '100g bean sprouts', '50g crushed peanuts', '3 spring onions', '2 tablespoons vegetable oil', '1 lime'],
        instructions_list: ['Soak the rice noodles according to package directions.', 'Mix tamarind paste, fish sauce and brown sugar to make the sauce.', 'Heat oil in a wok and sauté garlic and shrimp until cooked.', 'Push the shrimp to one side and scramble the eggs in the wok.', 'Add the drained noodles and prepared sauce. Toss until evenly coated.', 'Stir in bean sprouts and chopped spring onions.', 'Serve topped with crushed peanuts and lime wedges.'],
        Calories: '540 kcal',
        Protein: '27g',
        Carbohydrates: '70g',
        Fat: '17g',
        Fiber: '4g',
        Sodium: '1020mg',
        chefs_tips: ['Do not oversoak the rice noodles', 'Prepare the sauce before starting to cook', 'Cook over high heat for the best texture', 'Add fresh lime juice just before eating'],
    },

    {
        image: 'images/Shrimp Scampi.jpg',
        alt: 'Shrimp Scampi',
        rating_value: '4.8',
        reviews: '356 reviews',
        prepT: 10,
        cookT: 15,
        servings: 2,
        difficulty: 'Easy',
        cuisine: 'Seafood',
        name: 'Shrimp Scampi',
        desc: 'Garlicky shrimp in white wine butter sauce',
        ingredients_list: ['400g large shrimp, peeled', '300g linguine pasta', '6 cloves garlic, minced', '1/2 cup white wine', '4 tablespoons butter', '2 tablespoons olive oil', 'Fresh parsley, chopped', 'Lemon juice and zest', 'Red pepper flakes'],
        instructions_list: ['Cook linguine in salted boiling water until al dente.', 'Heat olive oil and half of the butter in a large skillet.', 'Add garlic and red pepper flakes and cook until fragrant.', 'Add shrimp and cook until pink and opaque, then remove from the skillet.', 'Pour in white wine and lemon juice. Simmer until slightly reduced.', 'Add the remaining butter, cooked pasta and shrimp. Toss everything together.', 'Garnish with fresh parsley and lemon zest before serving.'],
        Calories: '640 kcal',
        Protein: '42g',
        Carbohydrates: '68g',
        Fat: '22g',
        Fiber: '3g',
        Sodium: '740mg',
        chefs_tips: ['Do not overcook the shrimp', 'Use fresh garlic for the best flavor', 'Reserve pasta water to loosen the sauce if needed', 'Chicken stock can be used instead of white wine'],
    },
]

var rngNoRepeat = JSON.parse(localStorage.getItem('noRepeatOnRefresh'))

function anotherRecipe() {

    var rng = Math.floor(Math.random() * recipes.length)

    while (rng == rngNoRepeat) {
        rng = Math.floor(Math.random() * recipes.length)
    }

    rngNoRepeat = rng

    localStorage.setItem('noRepeatOnRefresh', JSON.stringify(rngNoRepeat))

    var recipeCard = `<div class="recipe-image col-12 col-lg-5">

                    <img src="${recipes[rng].image}" class="recipe-photo w-100 h-100" alt="${recipes[rng].alt}">

                    <div class="recipe-rating d-flex align-items-center gap-2">
                        <i class="fa-solid fa-star"></i>
                        <span class="rating-value">${recipes[rng].rating_value}</span>
                        <span class="reviews">(${recipes[rng].reviews})</span>
                    </div>

                    <div class="recipe-stats d-flex text-center">

                        <div class="w-100">
                            <i class="fa-solid fa-clock prep-icon"></i>
                            <p>Prep Time</p>
                            <span>${recipes[rng].prepT} min</span>
                        </div>

                        <div class="w-100">
                            <i class="fa-solid fa-fire-burner cook-icon"></i>
                            <p>Cook Time</p>
                            <span>${recipes[rng].cookT} min</span>
                        </div>

                        <div class="w-100">
                            <i class="fa-solid fa-users servings-icon"></i>
                            <p>Servings</p>
                            <span>${recipes[rng].servings} people</span>
                        </div>

                    </div>

                </div>

                <div class="recipe-content col-12 col-lg-7">

                    <div class="recipe-heading d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3">

                        <div>
                            <div class="recipe-badges d-flex gap-2 mb-3">
                                <span class="difficulty">${recipes[rng].difficulty}</span>
                                <span class="cuisine">${recipes[rng].cuisine}</span>
                            </div>

                            <h2>${recipes[rng].name}</h2>
                            <p>${recipes[rng].desc}</p>
                        </div>

                        <div class="recipe-actions d-flex gap-2 order-first order-md-0 align-self-end align-self-md-center">
                            <button class="btn">
                                <i class="fa-solid fa-bookmark"></i>
                            </button>

                            <button class="btn">
                                <i class="fa-solid fa-share-nodes"></i>
                            </button>
                        </div>

                    </div>

                    <div id="prepWarning" class="prep-warning d-flex align-items-center gap-3 mt-4 d-none">
                        <i class="fa-solid fa-triangle-exclamation"></i>
                        <div>
                            <h6>Extended Preparation Time</h6>
                            <p>This recipe requires more than 45 minutes to prepare. Plan accordingly!</p>
                        </div>
                    </div>

                    <ul class="nav nav-tabs nav-fill recipe-tabs mt-4 mb-4">

                        <li class="nav-item">
                            <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#ingredients">
                                <i class="fa-solid fa-list-check"></i>
                                Ingredients
                            </button>
                        </li>

                        <li class="nav-item">
                            <button class="nav-link" data-bs-toggle="tab" data-bs-target="#instructions">
                                <i class="fa-solid fa-book-open"></i>
                                Instructions
                            </button>
                        </li>

                        <li class="nav-item">
                            <button class="nav-link" data-bs-toggle="tab" data-bs-target="#nutrition">
                                <i class="fa-solid fa-chart-pie"></i>
                                Nutrition
                            </button>
                        </li>

                        <li class="nav-item">
                            <button class="nav-link" data-bs-toggle="tab" data-bs-target="#tips">
                                <i class="fa-solid fa-lightbulb"></i>
                                Chef's Tips
                            </button>
                        </li>

                    </ul>

                    <div class="tab-content recipe-tab-content">

                        <div class="tab-pane show active" id="ingredients">

                            <ul class="ingredients-list list-unstyled mb-0">
                                ${ingredientsList(rng)}
                            </ul>

                        </div>

                        <div class="tab-pane" id="instructions">

                            <ul class="instructions-list list-unstyled mb-0">
                                ${instructionsList(rng)}                                
                            </ul>

                        </div>

                        <div class="tab-pane" id="nutrition">

                            <div class="row g-3">

                                <div class="col-12 col-md-6">
                                    <div class="nutrition-item">
                                        <div class="d-flex align-items-center gap-3">
                                            <div class="nutrition-icon calories-icon">
                                                <i class="fa-solid fa-fire"></i>
                                            </div>
                                            <span>Calories</span>
                                        </div>
                                        <strong>${recipes[rng].Calories}</strong>
                                    </div>
                                </div>

                                <div class="col-12 col-md-6">
                                    <div class="nutrition-item">
                                        <div class="d-flex align-items-center gap-3">
                                            <div class="nutrition-icon protein-icon">
                                                <i class="fa-solid fa-dumbbell"></i>
                                            </div>
                                            <span>Protein</span>
                                        </div>
                                        <strong>${recipes[rng].Protein}</strong>
                                    </div>
                                </div>

                                <div class="col-12 col-md-6">
                                    <div class="nutrition-item">
                                        <div class="d-flex align-items-center gap-3">
                                            <div class="nutrition-icon carbs-icon">
                                                <i class="fa-solid fa-wheat-awn"></i>
                                            </div>
                                            <span>Carbohydrates</span>
                                        </div>
                                        <strong>${recipes[rng].Carbohydrates}</strong>
                                    </div>
                                </div>

                                <div class="col-12 col-md-6">
                                    <div class="nutrition-item">
                                        <div class="d-flex align-items-center gap-3">
                                            <div class="nutrition-icon fat-icon">
                                                <i class="fa-solid fa-droplet"></i>
                                            </div>
                                            <span>Fat</span>
                                        </div>
                                        <strong>${recipes[rng].Fat}</strong>
                                    </div>
                                </div>

                                <div class="col-12 col-md-6">
                                    <div class="nutrition-item">
                                        <div class="d-flex align-items-center gap-3">
                                            <div class="nutrition-icon fiber-icon">
                                                <i class="fa-solid fa-seedling"></i>
                                            </div>
                                            <span>Fiber</span>
                                        </div>
                                        <strong>${recipes[rng].Fiber}</strong>
                                    </div>
                                </div>

                                <div class="col-12 col-md-6">
                                    <div class="nutrition-item">
                                        <div class="d-flex align-items-center gap-3">
                                            <div class="nutrition-icon sodium-icon">
                                                <i class="fa-solid fa-cube"></i>
                                            </div>
                                            <span>Sodium</span>
                                        </div>
                                        <strong>${recipes[rng].Sodium}</strong>
                                    </div>
                                </div>

                            </div>

                        </div>

                        <div class="tab-pane" id="tips">

                            <ul class="tips-list list-unstyled mb-0">
                                ${tipsList(rng)}
                            </ul>

                        </div>

                    </div>

                    <div class="recipe-footer border-top mt-4 pt-4">
                        <button onclick="anotherRecipe()" class="btn another-recipe">
                            <i class="fa-solid fa-arrows-rotate me-1"></i>
                            Try Another Recipe
                        </button>
                    </div>

                </div>`

    document.getElementById('recipe-card').innerHTML = recipeCard

    prepWarning(rng) // accesses the ID after it enters the DOM
}

function prepWarning(index) {

    var prepWarning = document.getElementById('prepWarning')

    if (recipes[index].prepT + recipes[index].cookT > 45) {
        prepWarning.classList.remove('d-none')
    }

}

function ingredientsList(index) {

    var ingredientsBox = ''

    for (var i = 0; i < recipes[index].ingredients_list.length; i++) {

        ingredientsBox += `<li><span>${i + 1}</span>${recipes[index].ingredients_list[i]}</li>`

    }
    return ingredientsBox
}

function instructionsList(index) {

    var instructionsBox = ''

    for (var i = 0; i < recipes[index].instructions_list.length; i++) {

        instructionsBox += `<li>
                                <span>${i + 1}</span>
                                <p>${recipes[index].instructions_list[i]}</p>
                            </li>`
    }
    return instructionsBox
}

function tipsList(index) {

    var tipsBox = ''

    for (var i = 0; i < recipes[index].chefs_tips.length; i++) {

        tipsBox += `<li>
                        <i class="fa-solid fa-circle-check"></i>
                        <span>${recipes[index].chefs_tips[i]}</span>
                    </li>`
    }
    return tipsBox
}

anotherRecipe()