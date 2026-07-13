export function getLocalRecommendations(query, products) {
  const cleanQuery = query.toLowerCase().trim();
  
  // 1. Extract budget constraint
  // Matches "under 50000", "less than ₹15,000", "below 50000", "max 200", "budget 300", etc.
  let budget = null;
  const budgetRegexes = [
    /(?:under|less than|below|max|budget|limit|price of)\s*[$₹]?\s*(\d+(?:,\d+)*(?:\.\d+)?)/i,
    /under\s*[$₹]?\s*(\d+(?:,\d+)*(?:\.\d+)?)/i,
    /[$₹]?\s*(\d+(?:,\d+)*(?:\.\d+)?)\s*(?:or less|max|budget)/i
  ];
  
  for (const regex of budgetRegexes) {
    const match = cleanQuery.match(regex);
    if (match && match[1]) {
      budget = parseFloat(match[1].replace(/,/g, ""));
      break;
    }
  }

  // 2. Map queries to categories with strict product-type keywords
  const categoryKeywords = {
    "Mobile Phones": ["phone", "mobile", "smartphone", "handset", "cellphone", "android", "iphone", "calling"],
    "Electronics": ["electronics", "gadget", "tech", "device", "audio", "sound", "ear", "headphone", "watch", "smartwatch", "keyboard", "charger", "charging", "magsafe", "bluetooth"],
    "Home & Kitchen": ["home", "kitchen", "appliance", "coffee", "espresso", "clean", "vacuum", "robot", "purifier", "air", "lamp", "light", "lighting", "desk lamp"],
    "Fitness & Sports": ["fitness", "sports", "workout", "gym", "exercise", "yoga", "dumbbell", "weight", "strength", "wellness", "stretch"],
    "Fashion & Accessories": ["fashion", "clothing", "backpack", "bag", "leather", "glasses", "sunglasses", "polarized", "accessories", "style", "travel"],
    "Books & Gaming": ["book", "read", "reader", "gaming", "game", "notebook", "vr", "virtual reality", "write", "notes", "stationery"]
  };

  // Strict product-type keywords: if ANY of these appear, ONLY recommend from that category
  const strictCategoryTriggers = {
    "Mobile Phones": ["phone", "mobile", "smartphone", "handset", "cellphone"],
    "Electronics": ["headphone", "earphone", "earbud", "keyboard", "smartwatch"],
    "Home & Kitchen": ["coffee machine", "espresso machine", "vacuum", "purifier", "lamp"],
    "Fitness & Sports": ["dumbbell", "yoga mat", "treadmill"],
    "Books & Gaming": ["e-reader", "vr headset"]
  };

  // Check for strict category match first
  let strictCategory = null;
  for (const [category, triggers] of Object.entries(strictCategoryTriggers)) {
    if (triggers.some(trigger => cleanQuery.includes(trigger))) {
      strictCategory = category;
      break;
    }
  }

  // Find categories mentioned or implied (used if no strict match)
  const targetCategories = [];
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (keywords.some(keyword => cleanQuery.includes(keyword))) {
      targetCategories.push(category);
    }
  }

  // 3. Score products
  const scoredProducts = products.map(product => {
    let score = 0;

    // If strict category is detected, ONLY score products from that category
    if (strictCategory) {
      if (product.category !== strictCategory) {
        return { product, score: -100, passesBudget: true };
      }
      // Big bonus for being in the exact category
      score += 15;
    } else {
      // Check category match (soft)
      if (targetCategories.includes(product.category)) {
        score += 10;
      }
    }

    // Check name and description matches
    const nameLower = product.name.toLowerCase();
    const descLower = product.description.toLowerCase();
    
    const queryWords = cleanQuery.replace(/[₹$,]/g, "").split(/\s+/).filter(w => w.length > 2);
    queryWords.forEach(word => {
      if (nameLower.includes(word)) score += 5;
      if (descLower.includes(word)) score += 2;
    });
    
    // Check individual tags
    product.tags.forEach(tag => {
      if (cleanQuery.includes(tag.toLowerCase())) {
        score += 3;
      }
    });

    // Check features
    product.features.forEach(feature => {
      const featureLower = feature.toLowerCase();
      queryWords.forEach(word => {
        if (featureLower.includes(word)) score += 1;
      });
    });

    // Handle budget constraint
    let passesBudget = true;
    if (budget !== null) {
      if (product.price <= budget) {
        score += 5;
      } else {
        passesBudget = false;
        score -= 20;
      }
    }

    return {
      product,
      score,
      passesBudget
    };
  });

  // Filter out products that have extremely low scores
  let candidates = scoredProducts.filter(item => item.score > 0);
  
  // If we applied budget, prefer things that pass budget
  const budgetPassers = candidates.filter(item => item.passesBudget);
  if (budgetPassers.length > 0) {
    candidates = budgetPassers;
  }

  // Sort by score descending, then by rating descending, then price ascending
  candidates.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.product.rating !== a.product.rating) return b.product.rating - a.product.rating;
    return a.product.price - b.product.price;
  });

  // Grab the top recommendations (max 3)
  const topRecommendations = candidates.slice(0, 3).map(c => c.product);

  // 4. Generate AI-like explanation
  let explanation = "";
  let recommendationsList = [];
  let alternativeSuggestion = "";

  if (topRecommendations.length === 0) {
    explanation = "I couldn't find anything matching your specific search, but here are some of our highly-rated customer favorites!";
    const topThree = [...products].sort((a, b) => b.rating - a.rating).slice(0, 3);
    recommendationsList = topThree.map(p => ({
      productId: p.id,
      reason: `The ${p.name} is one of our top-rated products with a ${p.rating}★ rating, offering great value.`
    }));
    alternativeSuggestion = "Try searching for categories like 'phone', 'electronics', 'fitness', or specify a different budget.";
  } else {
    const budgetText = budget ? ` under ₹${budget.toLocaleString("en-IN")}` : "";
    const categoryText = strictCategory ? ` in ${strictCategory}` : "";
    explanation = `I found some excellent options for you${categoryText}${budgetText}! Based on your interest in "${query}", here are my personalized recommendations:`;
    
    recommendationsList = topRecommendations.map(p => {
      let reason = "";
      if (budget !== null) {
        reason = `At ₹${p.price.toLocaleString("en-IN")}, the ${p.name} fits your budget perfectly while offering premium features like: ${p.features[0]}.`;
      } else {
        reason = `The ${p.name} stands out in ${p.category} with its ${p.rating}★ rating. It features ${p.features[0].toLowerCase()} which matches your interest.`;
      }
      return {
        productId: p.id,
        reason
      };
    });

    // Generate alternative suggestion
    const firstRec = topRecommendations[0];
    const related = products.find(p => p.category === firstRec.category && p.id !== firstRec.id && !topRecommendations.some(r => r.id === p.id) && (!budget || p.price <= budget));
    if (related) {
      alternativeSuggestion = `You might also want to look at the ${related.name} (₹${related.price.toLocaleString("en-IN")}) as a comparable alternative in the same category.`;
    } else {
      alternativeSuggestion = "Let me know if you would like to adjust your price range or check out other categories!";
    }
  }

  return {
    explanation,
    recommendations: recommendationsList,
    alternativeSuggestion
  };
}
