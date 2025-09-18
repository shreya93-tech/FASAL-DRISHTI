// Embedded JavaScript
const translations = {
    en: {
        appTitle: "Fasal Drishti", 
        suggesterTitle: "Find the Best Crop for Your Soil",
        suggesterSubtitle: "Not sure what to plant? Get a quick recommendation.",
        suggesterSoilLabel: "Select Your Soil Type",
        suggestCropButton: "Suggest Crop",
        suggestionText: "Suggested Crop:",
        cropSuggestions: {
            "alluvial soil": { crops: "Rice, Wheat, or Sugarcane", reason: "This soil is rich in nutrients and has good water retention, ideal for these high-yield crops." },
            "clayey": { crops: "Sugarcane or Pulses", reason: "Clayey soil holds moisture well, which is excellent for thirsty crops like sugarcane and many pulses." },
            "red soil": { crops: "Millets or Cotton", reason: "This soil is well-drained and warms up quickly, suiting drought-resistant crops like millets and cotton." },
            "black soil": { crops: "Cotton or Sugarcane", reason: "Known for its high fertility and moisture retention, this soil is perfect for cash crops like cotton." },
            "desert soil": { crops: "Millets or Pulses", reason: "These crops are hardy and require less water, making them suitable for arid, sandy conditions." },
            "mountain soil": { crops: "Tea, Coffee, or Maize", reason: "The unique composition and slope of mountain soil are ideal for plantation crops and maize." },
            "laterite soil": { crops: "Tea, Coffee, or Arecanut", reason: "While not highly fertile, this soil is suitable for plantation crops that thrive in acidic conditions." }
        },
        formTitle: "Enter Crop Details", formSubtitle: "Provide some details to get your yield prediction and advice.", locationLabel: "Location", cropLabel: "Select Crop", sowingDateLabel: "Sowing Date", soilTypeLabel: "Soil Type", predictButton: "Get Prediction", loadingText: "Fetching real-time data and running analysis...", 
        dashboardTitle: "Your Farm Dashboard", 
        dashboardTitleForecast: "Your Planting Forecast",
        startOverText: "Start Over", 
        yieldTitle: "Predicted Yield", 
        yieldTitleForecast: "Forecasted Yield",
        yieldUnit: "Quintals/Acre", yieldRangeLow: "Low", yieldRangeHigh: "High", weatherTitle: "5-Day Weather Forecast", soilHealthTitle: "Soil Health Metrics", nitrogen: "Nitrogen", phosphorus: "Phosphorus", potassium: "Potassium", irrigationTitle: "Irrigation", fertilizerTitle: "Fertilization", pestTitle: "Pest Control",
        locationPlaceholder: "e.g., Nagpur, Maharashtra",
        getDashboardSubtitle: (crop, days) => `Report for your ${crop} crop, ${days} days into its cycle.`,
        getDashboardSubtitleForecast: (crop, date) => `A plan for your ${crop} crop, to be sown on ${date}.`,
        pre_sowing_recommendations: {
            irrigation: "Prepare your fields by ensuring proper moisture levels. A pre-sowing irrigation can create an ideal seedbed for germination.",
            fertilizer: "Incorporate a basal dose of compost or a balanced NPK fertilizer into the soil while preparing the land. This provides essential nutrients for the initial growth phase.",
            pest: "Check the field for any existing weeds or pests. Proper tillage and land preparation can significantly reduce pest pressure after sowing."
        },
        irrigation: { 
            no_rain: ["The next few days look dry. It would be wise to irrigate in the next 48 hours to prevent moisture stress.", "With no rain on the horizon, check the soil moisture at a 4-inch depth. If it feels dry, it's time to water.", "You might want to consider using drip irrigation or sprinklers during this dry spell to maximize water efficiency."],
            rain: ["Looks like rain is on the way. You can hold off on irrigating for now; let nature do the work.", "Heads up, heavy rain is forecast. It's a good idea to check your field's drainage to prevent waterlogging.", "With rain coming, you can safely skip the next irrigation cycle. This will save water and prevent over-saturation."]
        },
        fertilizer: {
            germination: { // 0-25 days
                low_n: ["Your seedlings need a good start. The soil's a bit low on Nitrogen, so a light top-dressing with Urea would be very helpful right now.", "To encourage strong early growth, consider a starter NPK fertilizer. The Nitrogen levels are a bit deficient for this crucial stage."],
                ok: ["Nutrient levels look great for germination. Just keep the soil consistently moist and watch for those first true leaves to appear."]
            },
            vegetative: { // 26-70 days
                low_n: ["The crop is in its active growth phase and is hungry for Nitrogen. Top-dressing with Ammonium Sulphate is a good move to support healthy leaf development.", "We're seeing a dip in Nitrogen levels. Applying a layer of well-rotted compost or a balanced NPK fertilizer will help sustain vigorous growth."],
                low_p: ["Phosphorus is key for strong roots, and levels are a bit low. An application of DAP fertilizer would be beneficial now.", "To ensure a robust root system, we recommend using Single Super Phosphate. Your soil's Phosphorus level is a little deficient for this stage."],
                ok: ["The soil is providing plenty of food for your crop's growth stage. Stick to your standard fertilization plan and keep an eye on the leaf color for any changes."]
            },
            flowering: { // 71+ days
                low_k: ["Potassium is vital for flowering and fruit quality. Your soil is a bit lacking, so applying Muriate of Potash (MOP) will directly contribute to a better harvest.", "Low Potassium can lead to weaker stalks and a disappointing yield. We'd advise an application of Sulphate of Potash (SOP) soon."],
                ok: ["Nutrient levels are looking well-balanced for this final push. You could start reducing Nitrogen application to encourage the plant to focus its energy on flowers and fruit, not just leaves."]
            }
        },
        pest: { 
            low: (temp) => [`Things are looking calm. The current temperature (${temp}°C) isn't ideal for major pests, so just continue your regular field monitoring.`, `Conditions don't favor a pest outbreak right now. It's a good opportunity to focus on weed control to reduce future hiding spots for pests.`],
            medium: (temp, humidity) => [`Keep an eye out for fungal diseases. The high humidity (${humidity}%) could encourage them. Ensuring good field drainage is a smart preventive step.`, `With humidity at ${humidity}%, mildew could become an issue. If your crop is dense, try to improve air circulation around the plants.`],
            high: (temp, humidity) => [`Alert: Conditions are perfect for pests like aphids due to the warm (${temp}°C) and humid (${humidity}%) weather. A proactive spray of a neem oil solution is highly recommended.`, `The warm and humid weather is favorable for stem borers. It's a good time to inspect your plants closely and consider using pheromone traps.`, `We're expecting high pest pressure. Using yellow sticky traps can help you monitor what's out there, and applying horticultural oil can be a good preventive measure.`]
        }
    },
    hi: {
        appTitle: "फ़सल दृष्टि",
        suggesterTitle: "अपनी मिट्टी के लिए सर्वश्रेष्ठ फसल खोजें",
        suggesterSubtitle: "क्या लगाएं यकीन नहीं? तुरंत सिफारिश प्राप्त करें।",
        suggesterSoilLabel: "अपनी मिट्टी का प्रकार चुनें",
        suggestCropButton: "फसल सुझाएं",
        suggestionText: "सुझाई गई फसल:",
        cropSuggestions: {
            "alluvial soil": { crops: "चावल, गेहूं, या गन्ना", reason: "यह मिट्टी पोषक तत्वों से भरपूर है और इसमें अच्छी जल धारण क्षमता है, जो इन उच्च उपज वाली फसलों के लिए आदर्श है।" },
            "clayey": { crops: "गन्ना या दालें", reason: "चिकनी मिट्टी अच्छी तरह से नमी रखती है, जो गन्ने और कई दालों जैसी प्यासी फसलों के लिए उत्कृष्ट है।" },
            "red soil": { crops: "बाजरा या कपास", reason: "यह मिट्टी अच्छी तरह से सूखी रहती है और जल्दी गर्म हो जाती है, जो बाजरा और कपास जैसी सूखा प्रतिरोधी फसलों के लिए उपयुक्त है।" },
            "black soil": { crops: "कपास या गन्ना", reason: "अपनी उच्च उर्वरता और नमी प्रतिधारण के लिए जानी जाने वाली यह मिट्टी कपास जैसी नकदी फसलों के लिए एकदम सही है।" },
            "desert soil": { crops: "बाजरा या दालें", reason: "ये फसलें कठोर होती हैं और इन्हें कम पानी की आवश्यकता होती है, जो इन्हें शुष्क, रेतीली परिस्थितियों के लिए उपयुक्त बनाती है।" },
            "mountain soil": { crops: "चाय, कॉफी, या मक्का", reason: "पहाड़ी मिट्टी की अनूठी संरचना और ढलान वृक्षारोपड़ फसलों और मक्का के लिए आदर्श हैं।" },
            "laterite soil": { crops: "चाय, कॉफी, या सुपारी", reason: "अत्यधिक उपजाऊ न होने पर, यह मिट्टी उन वृक्षारोपड़ फसलों के लिए उपयुक्त है जो अम्लीय परिस्थितियों में पनपती हैं।" }
        },
        formTitle: "फ़सल का विवरण दर्ज करें", formSubtitle: "उपज की भविष्यवाणी और सलाह पाने के लिए कुछ विवरण प्रदान करें।", locationLabel: "स्थान", cropLabel: "फ़सल चुनें", sowingDateLabel: "बुवाई की तारीख", soilTypeLabel: "मिट्टी का प्रकार", predictButton: "भविष्यवाणी प्राप्त करें", loadingText: "वास्तविक समय का डेटा प्राप्त किया जा रहा है और विश्लेषण चल रहा है...", 
        dashboardTitle: "आपका फार्म डैशबोर्ड", 
        dashboardTitleForecast: "आपकी रोपण पूर्वानुमान",
        startOverText: "फिर से शुरू करें", 
        yieldTitle: "अनुमानित उपज", 
        yieldTitleForecast: "पूर्वानुमानित उपज",
        yieldUnit: "क्विंटल/एकड़", yieldRangeLow: "कम", yieldRangeHigh: "उच्च", weatherTitle: "5-दिन का मौसम पूर्वानुमान", soilHealthTitle: "मृदा स्वास्थ्य मीट्रिक्स", nitrogen: "नाइट्रोजन", phosphorus: "फास्फोरस", potassium: "पोटेशियम", irrigationTitle: "सिंचाई", fertilizerTitle: "उर्वरकीकरण", pestTitle: "कीट नियंत्रण",
        locationPlaceholder: "उदा., नागपुर, महाराष्ट्र",
        getDashboardSubtitle: (crop, days) => `आपकी ${crop} फ़सल के लिए रिपोर्ट, बुवाई के ${days} दिन बाद।`,
        getDashboardSubtitleForecast: (crop, date) => `आपकी ${crop} फसल के लिए एक योजना, जिसे ${date} को बोया जाएगा।`,
        pre_sowing_recommendations: {
            irrigation: "उचित नमी का स्तर सुनिश्चित करके अपने खेतों को तैयार करें। बुवाई से पहले की सिंचाई अंकुरण के लिए एक आदर्श बीज-क्यारी बना सकती है।",
            fertilizer: "भूमि तैयार करते समय मिट्टी में खाद या संतुलित एनपीके उर्वरक की एक बुनियादी खुराक शामिल करें। यह प्रारंभिक विकास चरण के लिए आवश्यक पोषक तत्व प्रदान करता है।",
            pest: "खेत में किसी भी मौजूदा खरपतवार या कीटों की जाँच करें। उचित जुताई और भूमि की तैयारी बुवाई के बाद कीटों के दबाव को काफी कम कर सकती है।"
        },
        irrigation: {
            no_rain: ["अगले कुछ दिन शुष्क दिख रहे हैं। नमी के तनाव को रोकने के लिए अगले 48 घंटों में सिंचाई करना बुद्धिमानी होगी।", "बारिश का कोई अनुमान नहीं है, 4 इंच की गहराई पर मिट्टी की नमी की जाँच करें। यदि यह सूखी लगती है, तो पानी देने का समय है।", "पानी की दक्षता को अधिकतम करने के लिए इस शुष्क अवधि के दौरान ड्रिप सिंचाई या स्प्रिंकलर का उपयोग करने पर विचार कर सकते हैं।"],
            rain: ["ऐसा लगता है कि बारिश होने वाली है। आप अभी के लिए सिंचाई रोक सकते हैं; प्रकृति को अपना काम करने दें।", "सावधान, भारी बारिश का अनुमान है। जलभराव को रोकने के लिए अपने खेत की जल निकासी की जाँच करना एक अच्छा विचार है।", "बारिश आने के साथ, आप अगली सिंचाई चक्र को सुरक्षित रूप से छोड़ सकते हैं। इससे पानी की बचत होगी और अधिक संतृप्ति को रोका जा सकेगा।"]
        },
        fertilizer: {
            germination: { // 0-25 days
                low_n: ["आपके पौधों को एक अच्छी शुरुआत की जरूरत है। मिट्टी में नाइट्रोजन थोड़ा कम है, इसलिए यूरिया के साथ एक हल्की टॉप-ड्रेसिंग अभी बहुत मददगार होगी।", "मजबूत प्रारंभिक विकास को प्रोत्साहित करने के लिए, एक स्टार्टर एनपीके उर्वरक पर विचार करें। इस महत्वपूर्ण चरण के लिए नाइट्रोजन का स्तर थोड़ा कम है।"],
                ok: ["अंकुरण के लिए पोषक तत्वों का स्तर बहुत अच्छा लग रहा है। बस मिट्टी को लगातार नम रखें और पहली सच्ची पत्तियों के प्रकट होने की प्रतीक्षा करें।"]
            },
            vegetative: { // 26-70 days
                low_n: ["फसल अपनी सक्रिय वृद्धि अवस्था में है और नाइट्रोजन के लिए भूखी है। स्वस्थ पत्ती के विकास का समर्थन करने के लिए अमोनियम सल्फेट के साथ टॉप-ड्रेसिंग एक अच्छा कदम है।", "हम नाइट्रोजन के स्तर में गिरावट देख रहे हैं। अच्छी तरह से सड़ी हुई खाद या एक संतुलित एनपीके उर्वरक की एक परत लगाने से जोरदार विकास को बनाए रखने में मदद मिलेगी।"],
                low_p: ["फास्फोरस मजबूत जड़ों के लिए महत्वपूर्ण है, और स्तर थोड़ा कम है। डीएपी उर्वरक का उपयोग अब फायदेमंद होगा।", "एक मजबूत जड़ प्रणाली सुनिश्चित करने के लिए, हम सिंगल सुपर फॉस्फेट का उपयोग करने की सलाह देते हैं। इस चरण के लिए आपकी मिट्टी का फास्फोरस स्तर थोड़ा कम है।"],
                ok: ["मिट्टी आपकी फसल के विकास चरण के लिए पर्याप्त भोजन प्रदान कर रही है। अपनी मानक उर्वरक योजना पर टिके रहें और किसी भी बदलाव के लिए पत्ती के रंग पर नजर रखें।"]
            },
            flowering: { // 71+ days
                low_k: ["पोटेशियम फूल और फल की गुणवत्ता के लिए महत्वपूर्ण है। आपकी मिट्टी में थोड़ी कमी है, इसलिए म्यूरेट ऑफ पोटाश (MOP) लगाने से बेहतर फसल में सीधे योगदान मिलेगा।", "कम पोटेशियम कमजोर डंठल और निराशाजनक उपज का कारण बन सकता है। हम जल्द ही सल्फेट ऑफ पोटाश (SOP) के आवेदन की सलाह देंगे।"],
                ok: ["इस अंतिम धक्का के लिए पोषक तत्वों का स्तर अच्छी तरह से संतुलित दिख रहा है। आप नाइट्रोजन के आवेदन को थोड़ा कम करना शुरू कर सकते हैं ताकि पौधे को केवल पत्तियों के बजाय फूलों और फलों पर अपनी ऊर्जा केंद्रित करने के लिए प्रोत्साहित किया जा सके।"]
            }
        },
        pest: {
            low: (temp) => [`चीजें शांत दिख रही हैं। वर्तमान तापमान (${temp}°C) प्रमुख कीटों के लिए आदर्श नहीं है, इसलिए बस अपनी नियमित क्षेत्र निगरानी जारी रखें।`, `अभी कीटों के प्रकोप के लिए स्थितियाँ अनुकूल नहीं हैं। भविष्य में कीटों के लिए छिपने के स्थानों को कम करने के लिए खरपतवार नियंत्रण पर ध्यान केंद्रित करने का यह एक अच्छा अवसर है।`],
            medium: (temp, humidity) => [`फंगल रोगों पर नजर रखें। उच्च आर्द्रता (${humidity}%) उन्हें प्रोत्साहित कर सकती है। अच्छी क्षेत्र जल निकासी सुनिश्चित करना एक स्मार्ट निवारक कदम है।`, `${humidity}% पर आर्द्रता के साथ, फफूंदी एक मुद्दा बन सकती है। यदि आपकी फसल घनी है, तो पौधों के चारों ओर हवा के संचलन में सुधार करने का प्रयास करें।`],
            high: (temp, humidity) => [`चेतावनी: गर्म (${temp}°C) और आर्द्र (${humidity}%) मौसम के कारण एफिड्स जैसे कीटों के लिए स्थितियाँ एकदम सही हैं। नीम तेल के घोल का एक सक्रिय स्प्रे अत्यधिक अनुशंसित है।`, `गर्म और आर्द्र मौसम तना छेदक के लिए अनुकूल है। अपने पौधों का बारीकी से निरीक्षण करने और फेरोमोन ट्रैप का उपयोग करने पर विचार करने का यह एक अच्छा समय है।`, `हमें उच्च कीट दबाव की उम्मीद है। पीले चिपचिपे ट्रैप का उपयोग करने से आपको यह निगरानी करने में मदद मिल सकती है कि वहां क्या है, और बागवानी तेल लगाना एक अच्छा निवारक उपाय हो सकता है।`]
        }
    }
};

function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash |= 0; 
    }
    return Math.abs(hash);
}

function generateDataFromHash(location) {
    const hash = simpleHash(location.toLowerCase());
    const baseTemp = 20 + (hash % 15) + (Math.random() * 4 - 2); 
    const baseHumidity = 60 + (hash % 30) + (Math.random() * 10 - 5);
    const N = 100 + (hash % 80) + (Math.random() * 20 - 10);
    const P = 30 + (hash % 40) + (Math.random() * 10 - 5);
    const K = 150 + (hash % 80) + (Math.random() * 20 - 10);
    const pH = 6.0 + (hash % 20) / 10.0 + (Math.random() * 0.4 - 0.2);
    return { baseTemp, baseHumidity, soil: { N, P, K, pH } };
}

function fetchWeatherData(location) {
    const locData = generateDataFromHash(location);
    const weatherIcons = ['cloud-sun', 'cloud-drizzle', 'cloud-lightning', 'sun', 'cloudy', 'wind'];
    return new Promise(resolve => setTimeout(() => resolve(
        Array.from({length: 5}, (_, i) => ({
            day: { en: i === 0 ? 'Today' : new Date(Date.now() + i * 864e5).toLocaleDateString('en-US', { weekday: 'short' }), hi: i === 0 ? 'आज' : new Date(Date.now() + i * 864e5).toLocaleDateString('hi-IN', { weekday: 'short' }) },
            icon: weatherIcons[Math.floor(Math.random() * weatherIcons.length)],
            temp: Math.round(locData.baseTemp - i + (Math.random() * 6 - 3)),
            humidity: Math.round(Math.min(99, Math.max(50, locData.baseHumidity + (Math.random() * 10 - 5)))),
            rain: Math.round(Math.random() * 100)
        }))
    ), 800));
}

function fetchSoilData(location, soilType) {
    const locData = generateDataFromHash(location);
    return new Promise(resolve => setTimeout(() => { 
        let soilMetrics = { ...locData.soil, maxN: 200, maxP: 75, maxK: 250 }; 
         if (soilType.includes('clayey')) { soilMetrics.N -= 20; soilMetrics.P -= 10; soilMetrics.pH -= 0.4; } 
        else if (soilType.includes('red')) { soilMetrics.N -= 30; soilMetrics.P -= 15; soilMetrics.pH -= 0.6; }
        else if (soilType.includes('black')) { soilMetrics.N += 10; soilMetrics.P += 10; soilMetrics.K += 20; }
        else if (soilType.includes('loamy')) { soilMetrics.N += 5; soilMetrics.K -= 15; }
        soilMetrics.N = Math.max(80, Math.min(190, soilMetrics.N)); 
        soilMetrics.P = Math.max(20, Math.min(70, soilMetrics.P)); 
        soilMetrics.K = Math.max(130, Math.min(240, soilMetrics.K));
        soilMetrics.pH = Math.max(5.5, Math.min(8.5, soilMetrics.pH));
        resolve(soilMetrics); 
    }, 600));
}

function simulateRegressionModel(crop, days, weather, soil) {
    const baseYields = { rice: 24, wheat: 22, sugarcane: 350, pulse: 10, maize: 25, millets: 18, cotton: 15, coffee: 8, tea: 12, banana: 300, arecanut: 12, ginger: 20, turmeric: 22, coconut: 10, pepper: 5 }; 
    let yieldVal = baseYields[crop] * (0.95 + Math.random() * 0.1);
    const weights = { temp: -0.1, rain: 0.05, N: 0.02, P: 0.03, K: 0.01, days: 0.01 }; 
    const avgTemp = weather.reduce((a, d) => a + d.temp, 0) / weather.length; 
    const totalRain = weather.reduce((a, d) => a + d.rain, 0); 
    yieldVal += (avgTemp - 30) * weights.temp; 
    yieldVal += totalRain * weights.rain; 
    yieldVal += (soil.N - 130) * weights.N; 
    yieldVal += (soil.P - 50) * weights.P; 
    yieldVal += (soil.K - 200) * weights.K; 
    yieldVal += days * weights.days * (crop === 'sugarcane' || crop === 'banana' ? 0.1 : 1); 
    return Math.max(baseYields[crop] * 0.7, Math.min(yieldVal, baseYields[crop] * 1.5));
}

function getRandomAdvice(adviceArray) {
    return adviceArray[Math.floor(Math.random() * adviceArray.length)];
}

async function getPrediction(location, crop, sowingDateStr, soilType, isFuture) {
    const [weatherData, soilData] = await Promise.all([ fetchWeatherData(location), fetchSoilData(location, soilType) ]);
    const daysSinceSowing = isFuture ? 0 : Math.max(0, Math.floor((new Date() - new Date(sowingDateStr)) / 864e5));
    const predictedYield = simulateRegressionModel(crop, daysSinceSowing, weatherData, soilData);
    const t = translations[languageSelector.value];
    
    let recommendations;
    if (isFuture) {
        recommendations = t.pre_sowing_recommendations;
    } else {
        const willRainSoon = weatherData.slice(0, 3).some(d => d.rain > 50);
        const irrigationAdvice = getRandomAdvice(willRainSoon ? t.irrigation.rain : t.irrigation.no_rain);
        
        let fertilizerAdvice;
        if (daysSinceSowing <= 25) { // Germination
            fertilizerAdvice = (soilData.N < 125) ? getRandomAdvice(t.fertilizer.germination.low_n) : getRandomAdvice(t.fertilizer.germination.ok);
        } else if (daysSinceSowing <= 70) { // Vegetative
            if (soilData.N < 125) fertilizerAdvice = getRandomAdvice(t.fertilizer.vegetative.low_n);
            else if (soilData.P < 40) fertilizerAdvice = getRandomAdvice(t.fertilizer.vegetative.low_p);
            else fertilizerAdvice = getRandomAdvice(t.fertilizer.vegetative.ok);
        } else { // Flowering/Fruiting
            if (soilData.K < 190) fertilizerAdvice = getRandomAdvice(t.fertilizer.flowering.low_k);
            else fertilizerAdvice = getRandomAdvice(t.fertilizer.flowering.ok);
        }

        let pestAdvice; 
        const todayWeather = weatherData[0]; 
        if (todayWeather.humidity > 88 && todayWeather.temp > 28) pestAdvice = getRandomAdvice(t.pest.high(todayWeather.temp, todayWeather.humidity)); 
        else if (todayWeather.humidity > 80) pestAdvice = getRandomAdvice(t.pest.medium(todayWeather.temp, todayWeather.humidity)); 
        else pestAdvice = getRandomAdvice(t.pest.low(todayWeather.temp));
        
        recommendations = { irrigation: irrigationAdvice, fertilizer: fertilizerAdvice, pest: pestAdvice };
    }
    
    return { 
        predictedYield, daysSinceSowing, 
        weatherForecast: weatherData, 
        soilMetrics: soilData, 
        recommendations, 
        mode: isFuture ? 'forecast' : 'prediction',
        sowingDate: sowingDateStr
    };
}

function displayResults(data) {
    const lang = languageSelector.value; 
    const t = translations[lang]; 
    const cropName = document.getElementById('crop').options[document.getElementById('crop').selectedIndex].text.split(' ')[0];
    
    if (data.mode === 'forecast') {
        const sowingDateFormatted = new Date(data.sowingDate).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        document.getElementById('dashboard-title').textContent = t.dashboardTitleForecast;
        document.getElementById('dashboard-subtitle').textContent = t.getDashboardSubtitleForecast(cropName, sowingDateFormatted);
        document.getElementById('yield-title').textContent = t.yieldTitleForecast;
    } else {
        document.getElementById('dashboard-title').textContent = t.dashboardTitle;
        document.getElementById('dashboard-subtitle').textContent = t.getDashboardSubtitle(cropName, data.daysSinceSowing);
        document.getElementById('yield-title').textContent = t.yieldTitle;
    }
    
    const yieldBarFill = document.getElementById('yield-bar-fill');
    const yieldPredictionText = document.getElementById('yield-prediction'); 
    
    const maxYields = { rice: 40, wheat: 35, sugarcane: 500, pulse: 15, maize: 40, millets: 30, cotton: 25, coffee: 15, tea: 20, banana: 400, arecanut: 20, ginger: 30, turmeric: 35, coconut: 15, pepper: 8 };
    const maxYield = maxYields[document.getElementById('crop').value]; 
    const yieldPercent = Math.min(100, (data.predictedYield / maxYield) * 100); 
    
    setTimeout(() => { yieldBarFill.style.width = `${yieldPercent}%`; }, 100);

    let start = 0; 
    const end = parseFloat(data.predictedYield.toFixed(1)); 
    const duration = 1500; 
    const stepTime = Math.abs(Math.floor(duration / end));
    const timer = setInterval(() => { start += 0.1; yieldPredictionText.textContent = start.toFixed(1); if (start >= end) { clearInterval(timer); yieldPredictionText.textContent = end.toFixed(1); } }, stepTime > 0 ? stepTime : 1);
    
    const soilContainer = document.getElementById('soil-metrics'); 
    const { N, P, K, pH, maxN, maxP, maxK } = data.soilMetrics;
    soilContainer.innerHTML = `<div class="soil-metric"><span class="label">${t.nitrogen}</span><span class="value">${N.toFixed(0)}</span><div class="w-full bg-stone-200 dark:bg-stone-700 rounded-full h-1.5 mt-2"><div class="bg-green-500 h-1.5 rounded-full" style="width: ${ (N/maxN)*100}%"></div></div></div><div class="soil-metric"><span class="label">${t.phosphorus}</span><span class="value">${P.toFixed(0)}</span><div class="w-full bg-stone-200 dark:bg-stone-700 rounded-full h-1.5 mt-2"><div class="bg-amber-500 h-1.5 rounded-full" style="width: ${ (P/maxP)*100}%"></div></div></div><div class="soil-metric"><span class="label">${t.potassium}</span><span class="value">${K.toFixed(0)}</span><div class="w-full bg-stone-200 dark:bg-stone-700 rounded-full h-1.5 mt-2"><div class="bg-rose-500 h-1.5 rounded-full" style="width: ${ (K/maxK)*100}%"></div></div></div><div class="soil-metric"><span class="label">pH</span><span class="value">${pH.toFixed(1)}</span><div class="w-full bg-stone-200 dark:bg-stone-700 rounded-full h-1.5 mt-2"><div class="bg-sky-500 h-1.5 rounded-full" style="width: ${ (pH/14)*100}%"></div></div></div>`;
    
    const weatherContainer = document.getElementById('weather-forecast'); 
    weatherContainer.innerHTML = ''; 
    data.weatherForecast.forEach(day => { weatherContainer.innerHTML += `<div class="flex flex-col items-center space-y-1 p-2 flex-shrink-0 w-24"><p class="font-semibold text-sm text-stone-700 dark:text-stone-300">${day.day[lang]}</p><i data-lucide="${day.icon}" class="w-8 h-8 text-stone-600 dark:text-stone-400"></i><p class="text-lg font-medium text-stone-800 dark:text-stone-200">${day.temp}°C</p><div class="flex items-center text-xs text-sky-600 dark:text-sky-400"><i data-lucide="umbrella" class="w-3 h-3 mr-1"></i><span>${day.rain}%</span></div></div>`; });
    
    document.getElementById('irrigation-advice').textContent = data.recommendations.irrigation; 
    document.getElementById('fertilizer-advice').textContent = data.recommendations.fertilizer; 
    document.getElementById('pest-advice').textContent = data.recommendations.pest;
    lucide.createIcons(); 
    
    loadingSection.classList.add('hidden');
    resultsSection.classList.remove('hidden', 'animate-slide-out-down');
    resultsSection.classList.add('animate-slide-in-up');
    
    const cards = resultsSection.querySelectorAll('.results-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 100}ms`;
        card.classList.add('staggered-slide-in-up');
    });
}

function changeLanguage() {
    const lang = languageSelector.value; 
    const t = translations[lang]; 
    document.documentElement.lang = lang;
    const updateText = (id, key) => document.getElementById(id) && (document.getElementById(id).textContent = t[key]);
    
    ['appTitle', 'suggesterTitle', 'suggesterSubtitle', 'suggesterSoilLabel', 'suggestCropButton', 'suggestionText', 'formTitle', 'formSubtitle', 'locationLabel', 'cropLabel', 'sowingDateLabel', 'soilTypeLabel', 'predictButton', 'loadingText', 'dashboardTitle', 'startOverText', 'yieldTitle', 'yieldUnit', 'yieldRangeLow', 'yieldRangeHigh', 'weatherTitle', 'soilHealthTitle', 'irrigationTitle', 'fertilizerTitle', 'pestTitle'].forEach(key => updateText(key, key));
    
    document.getElementById('location').placeholder = t.locationPlaceholder;

    // Update suggestion if visible
    const suggestionResult = document.getElementById('suggestion-result');
    if (!suggestionResult.classList.contains('hidden')) {
        const soilType = document.getElementById('suggester-soil-type').value;
        const suggestion = t.cropSuggestions[soilType];
        if (suggestion) {
            document.getElementById('suggested-crop').textContent = suggestion.crops;
            document.getElementById('suggestion-reason').textContent = suggestion.reason;
        }
    }
}

const form = document.getElementById('crop-form'); 
const inputSection = document.getElementById('input-section'); 
const loadingSection = document.getElementById('loading-section'); 
const resultsSection = document.getElementById('results-section'); 
const startOverButton = document.getElementById('start-over-button'); 
const languageSelector = document.getElementById('language-selector'); 
const darkModeToggle = document.getElementById('dark-mode-toggle'); 
const htmlEl = document.documentElement;

// Suggester elements
const suggestCropButton = document.getElementById('suggest-crop-button');
const suggesterSoilType = document.getElementById('suggester-soil-type');
const suggestionResult = document.getElementById('suggestion-result');

function applyTheme(theme) {
    if (theme === 'dark') { htmlEl.classList.add('dark'); } 
    else { htmlEl.classList.remove('dark'); }
    localStorage.setItem('theme', theme);
}

darkModeToggle.addEventListener('click', () => {
    applyTheme(htmlEl.classList.contains('dark') ? 'light' : 'dark');
});

suggestCropButton.addEventListener('click', () => {
    const soilType = suggesterSoilType.value;
    const lang = languageSelector.value;
    const suggestion = translations[lang].cropSuggestions[soilType];
    
    if (suggestion) {
        document.getElementById('suggested-crop').textContent = suggestion.crops;
        document.getElementById('suggestion-reason').textContent = suggestion.reason;
        suggestionResult.classList.remove('hidden');
        suggestionResult.classList.add('animate-fade-in');
    }
});


form.addEventListener('submit', async (e) => {
    e.preventDefault(); 
    const locationInput = document.getElementById('location');
    const location = locationInput.value;
    const crop = document.getElementById('crop').value; 
    const sowingDateInput = document.getElementById('sowing-date');
    const sowingDate = sowingDateInput.value; 
    const soilType = document.getElementById('soil-type').value;

    if (!location) {
        locationInput.classList.add('border-red-500', 'ring-red-500');
        locationInput.focus();
        setTimeout(() => locationInput.classList.remove('border-red-500', 'ring-red-500'), 2000);
        return;
    }

    const today = new Date();
    const selectedDate = new Date(sowingDate);
    today.setHours(0,0,0,0); 

    if (!sowingDate) { 
        sowingDateInput.classList.add('border-red-500', 'ring-red-500'); 
        sowingDateInput.focus(); 
        setTimeout(() => sowingDateInput.classList.remove('border-red-500', 'ring-red-500'), 2000); 
        return; 
    }
    
    const isFuture = selectedDate > today;
    
    inputSection.classList.remove('animate-slide-in-up');
    inputSection.classList.add('animate-slide-out-down');
    
    setTimeout(() => {
        inputSection.classList.add('hidden');
        loadingSection.classList.remove('hidden');
        
        getPrediction(location, crop, sowingDate, soilType, isFuture).then(predictionData => { 
            displayResults(predictionData); 
        }).catch(error => {
            console.error("Failed to get prediction:", error); 
            loadingSection.classList.add('hidden'); 
            inputSection.classList.remove('hidden', 'animate-slide-out-down');
            inputSection.classList.add('animate-slide-in-up');
        });
    }, 500);
});

startOverButton.addEventListener('click', () => { 
    resultsSection.classList.remove('animate-slide-in-up');
    resultsSection.classList.add('animate-slide-out-down');
    
    setTimeout(() => {
        resultsSection.classList.add('hidden');
        inputSection.classList.remove('hidden', 'animate-slide-out-down');
        inputSection.classList.add('animate-slide-in-up');
        
        const cards = resultsSection.querySelectorAll('.results-card');
        cards.forEach(card => {
            card.classList.remove('staggered-slide-in-up');
        });

        form.reset(); 
    }, 500);
});

languageSelector.addEventListener('change', async () => {
    changeLanguage(); 
    if (!resultsSection.classList.contains('hidden')) { 
        const location = document.getElementById('location').value;
        const crop = document.getElementById('crop').value; 
        const sowingDate = document.getElementById('sowing-date').value; 
        const soilType = document.getElementById('soil-type').value; 
        const today = new Date();
        const selectedDate = new Date(sowingDate);
        today.setHours(0,0,0,0);
        const isFuture = selectedDate > today;
        const predictionData = await getPrediction(location, crop, sowingDate, soilType, isFuture); 
        displayResults(predictionData); 
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme) { applyTheme(savedTheme); } 
    else if (systemPrefersDark) { applyTheme('dark'); } 
    else { applyTheme('light'); }
    lucide.createIcons(); 
    changeLanguage();
});