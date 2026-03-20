// ===== BUSINESS SETTINGS =====
const businessName = "Engineering Corporation";
// ⚠️ PASTE THEIR GOOGLE REVIEW LINK BELOW ⚠️
const googleReviewLink = "https://g.page/r/CYt-5RAn4_IIEBM/review";

// ⚠️ PASTE YOUR NEW GOOGLE WEB APP URL BELOW ⚠️
const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxd-CNE07u_5x-QnxZkuzNhSms_dHpm7Dn_oWGO7bMj_xbdvxfRIeUCT2yzZNv9GNsS/exec"; 

// ===== REVIEW TEMPLATES (CASUAL & LOCAL TONE) =====
const templates = {
  // ---------- ENGLISH ----------
  en: {
    intro: [
      "Got my house work done from [BIZ], totally worth it.",
      "These guys at [BIZ] really know their stuff.",
      "If you need any civil work in Pune, just call [BIZ].",
      "Super happy with the fabrication work by [BIZ].",
      "Booked [BIZ] for our site work recently.",
      "Honestly, [BIZ] is the best for construction around here.",
      "Saw their work at a friend's place and hired [BIZ].",
      "Tension-free work done by [BIZ].",
      "[BIZ] team is super fast and reliable.",
      "Was looking for good contractors and found [BIZ]."
    ],
    middle: [
      "They don't use cheap materials, quality is top notch.",
      "Rates are actually pocket-friendly compared to others in the market.",
      "The workers are fast and don't make a mess of the place.",
      "Fabrication work was done exactly how we wanted it.",
      "No hidden charges, they tell you everything upfront.",
      "The owner actually listens to what you need and gives good advice.",
      "They finished the drainage work way before the deadline.",
      "Strong build quality and the final finishing is superb.",
      "Daily updates were given, didn't have to chase them around.",
      "They handle everything from start to finish, totally sorted."
    ],
    ending: [
      "100% recommended guys.",
      "Best contractors in Pune.",
      "Will definitely call them for future work.",
      "Blindly go with them.",
      "Paisa vasool work.",
      "Really happy with the final look.",
      "Good job team!",
      "Five stars from my side.",
      "Totally hassle-free experience.",
      "Great quality, no complaints at all."
    ]
  },

  // ---------- HINDI ----------
  hi: {
    intro: [
      "सच बोलूं तो [BIZ] का काम एकदम सॉलिड है।",
      "पुणे में कंस्ट्रक्शन के लिए [BIZ] से बढ़िया कोई नहीं।",
      "भाई, [BIZ] का फैब्रिकेशन वर्क एकदम कड़क है।",
      "मैंने अपने घर का काम [BIZ] को दिया था, टेंशन फ्री हो गया।",
      "[BIZ] के बंदे बहुत सही काम करते हैं।",
      "अगर घर बनवाना है तो [BIZ] को ही पकड़ो।",
      "इनका काम देखकर दिल खुश हो गया।",
      "[BIZ] की सर्विस एकदम फास्ट और बढ़िया है।",
      "दोस्त के कहने पर [BIZ] से काम करवाया था।",
      "सिविल वर्क के मामले में [BIZ] नंबर वन है।"
    ],
    middle: [
      "मटेरियल में कोई कंजूसी नहीं करते, एकदम ओरिजिनल माल लगाते हैं।",
      "बाजार से काफी सही रेट लगाते हैं यार।",
      "काम एकदम सफाई से करते हैं, कोई कचरा नहीं छोड़ते।",
      "जैसा डिज़ाइन माँगा था, बिल्कुल वैसा ही फैब्रिकेशन करके दिया।",
      "बीच में कोई एक्स्ट्रा पैसा नहीं मांगते, सब क्लियर रहता है।",
      "इनकी टीम बात बहुत अच्छे से सुनती और समझती है।",
      "ड्रेनेज का काम एकदम टाइम से पहले निपटा दिया।",
      "मजबूती और फिनिशिंग दोनों एक नंबर है।",
      "रोज का अपडेट देते हैं, पीछे नहीं भागना पड़ता।",
      "शुरू से आखिर तक सब खुद संभाल लेते हैं, हमें कुछ नहीं करना पड़ा।"
    ],
    ending: [
      "आँख बंद करके काम दे दो भाई।",
      "मेरी तरफ से 100% रिकमेंडेशन।",
      "पैसा वसूल काम है एकदम।",
      "पुणे के बेस्ट कॉन्ट्रैक्टर हैं ये।",
      "आगे भी इन्ही से काम करवाऊंगा।",
      "टेंशन फ्री एक्सपीरियंस रहा।",
      "गुड जॉब टीम [BIZ]!",
      "एकदम झकास काम किया है।",
      "क्वालिटी में कोई कॉम्प्रोमाइज नहीं।",
      "मेरी तरफ से फुल 5 स्टार।"
    ]
  },

  // ---------- MARATHI ----------
  mr: {
    intro: [
      "खरं सांगायचं तर [BIZ] चं काम एकदम एक नंबर आहे.",
      "पुण्यात कन्स्ट्रक्शनसाठी [BIZ] लाच काम द्या.",
      "भावांनो, [BIZ] चं फॅब्रिकेशन एकदम कडक आहे.",
      "मी माझ्या घराचं काम [BIZ] कडून करून घेतलं, एकदम टेंशन फ्री.",
      "[BIZ] ची माणसं खूप भारी काम करतात.",
      "घर बांधायचं असेल तर [BIZ] लाच गाठा.",
      "यांचं काम बघून एकदम भारी वाटलं.",
      "[BIZ] ची सर्व्हिस एकदम फास्ट आहे.",
      "मित्राने सांगितलं म्हणून [BIZ] ला काम दिलं होतं.",
      "सिव्हिल वर्क मध्ये [BIZ] चा नाद खुळा."
    ],
    middle: [
      "मटेरियलमध्ये अजिबात कंजूषी करत नाहीत, सगळं भारी वापरतात.",
      "मार्केटपेक्षा यांचे रेट्स खूपच परवडणारे आहेत.",
      "काम एकदम स्वच्छ करतात, कुठेही पसारा करत नाहीत.",
      "जशी डिझाईन सांगितली होती, तशीच फॅब्रिकेशन करून दिली.",
      "मध्येच एक्स्ट्रा पैसे मागत नाहीत, सगळं आधीच क्लिअर असतं.",
      "यांची टीम आपलं म्हणणं व्यवस्थित ऐकून घेते.",
      "ड्रेनेजचं काम एकदम वेळेच्या आधीच पूर्ण केलं.",
      "मजबुती आणि फिनिशिंग दोन्ही एकदम कडक.",
      "रोजचा अपडेट देतात, त्यांच्या मागे लागावं लागत नाही.",
      "सुरुवातीपासून शेवटपर्यंत सगळं स्वतःच हँडल करतात."
    ],
    ending: [
      "डोळे झाकून काम द्या भावांनो.",
      "माझ्याकडून १००% रेकमेंडेड.",
      "पैसे वसूल काम आहे एकदम.",
      "पुण्यातले बेस्ट कॉन्ट्रॅक्टर आहेत.",
      "पुढे काही काम निघाल्यास यांनाच देणार.",
      "एकदम टेंशन फ्री अनुभव.",
      "खूप भारी काम केलंय टीमने.",
      "एकदम झकास काम.",
      "क्वालिटीशी कोणतीही तडजोड नाही.",
      "माझ्याकडून फुल ५ स्टार."
    ]
  }
};

// ===== APP STATE =====
let currentLang = "en";
let shownCount = 0;
const batchSize = 10;
let generatedReviews = [];
let usedReviewsFromServer = []; 

// ===== HELPERS =====
function randomItem(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function createReview(lang) {
  const t = templates[lang];
  const intro = randomItem(t.intro).replace("[BIZ]", businessName);
  return `${intro} ${randomItem(t.middle)} ${randomItem(t.ending)}`;
}

// ===== INIT APP & CONNECT TO DB (BULLETPROOF VERSION) =====
async function initApp() {
  const reviewsBox = document.getElementById("reviews");
  if (reviewsBox) reviewsBox.innerHTML = "<p style='text-align:center; color: gray;'>Loading fresh reviews...</p>";
  document.getElementById("loadMoreBtn").style.display = "none";
  
  try {
    const response = await fetch(WEB_APP_URL);
    const data = await response.json();
    
    // SAFETY CHECK: Make sure we got an array back, otherwise start empty
    usedReviewsFromServer = Array.isArray(data) ? data : [];
    
  } catch (error) {
    console.error("Database connection failed. Loading offline mode.", error);
    usedReviewsFromServer = [];
  }
  
  setLanguage('en'); 
}

// ===== BUILD SAFE REVIEWS & FAILSAFE =====
function buildPool() {
  generatedReviews = [];
  const used = new Set();
  let safetyCounter = 0; 

  while (used.size < 30 && safetyCounter < 3000) {
    safetyCounter++;
    const newReview = createReview(currentLang);
    if (!usedReviewsFromServer.includes(newReview) && !used.has(newReview)) {
      used.add(newReview);
    }
  }

  generatedReviews = [...used];
  shownCount = 0;

  // The Failsafe: If all combinations are used
  if (generatedReviews.length === 0) {
    document.getElementById("reviews").innerHTML = `
      <div style="text-align:center; padding: 30px 10px;">
        <h3 style="margin-bottom:10px;">🎉 Thank You!</h3>
        <p style="color:gray;">We have received an overwhelming amount of support. All available unique reviews in this language have been posted.</p>
      </div>`;
    document.getElementById("loadMoreBtn").style.display = "none";
    return false; 
  }
  return true; 
}

// ===== LOAD MORE =====
function loadMore() {
  const box = document.getElementById("reviews");

  for (let i = 0; i < batchSize; i++) {
    if (shownCount >= generatedReviews.length) {
      document.getElementById("loadMoreBtn").style.display = "none";
      return;
    }

    const review = generatedReviews[shownCount];
    shownCount++;

    const card = document.createElement("div");
    card.className = "review-card";

    const text = document.createElement("p");
    text.textContent = review;

    const btn = document.createElement("button");
    btn.textContent = "Post Review";
    btn.className = "post-btn";
    btn.onclick = () => postReview(review);

    card.appendChild(text);
    card.appendChild(btn);
    box.appendChild(card);
  }
}

// ===== LANGUAGE SWITCH =====
function setLanguage(lang) {
  currentLang = lang;
  document.getElementById("reviews").innerHTML = "";
  document.getElementById("loadMoreBtn").style.display = "block";
  
  const poolBuilt = buildPool();
  if (poolBuilt) { loadMore(); }
}

// ===== COPY + OPEN GOOGLE + SAVE TO DB =====
function postReview(text) {
  navigator.clipboard.writeText(text).then(() => {
    window.open(googleReviewLink, "_blank");
    alert("Review copied 👍 Paste it on Google and press POST.");

    fetch(WEB_APP_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: JSON.stringify({ review: text })
    });

    usedReviewsFromServer.push(text);
  });
}

// ===== START THE ENGINE =====
initApp();
