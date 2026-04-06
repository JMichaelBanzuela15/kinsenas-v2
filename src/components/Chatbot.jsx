// components/Chatbot.jsx
// Adaptive AI assistant that understands the system logic and user context

import { useState, useEffect } from 'react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState('en'); // 'en' or 'tl'
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [conversationContext, setConversationContext] = useState({});
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [userProfile, setUserProfile] = useState({ 
    topicsAsked: {}, // Track frequency of topics: { expenses: 5, budget: 2, ... }
    questionsAsked: [],
    lastVisit: null,
    totalMessages: 0,
  });

  // Language translations
  const translations = {
    en: {
      placeholder: 'Ask me anything...',
      suggestionsTitle: '🎯 What do you want to know?',
      suggestionsDesc: 'Click any question below or ask me anything!',
      howToAdd: 'How do I add an expense?',
      whatIsBudget: 'What is a budget?',
      howToSave: 'How do I create a savings goal?',
      dashboardHelp: 'Explain the dashboard',
      viewTips: 'Give me a money tip',
      affirmGreat: ['Awesome! 🚀 Let me help you with that!', 'Perfect! 💪 Let\'s do this!', 'Great choice! 👍 What specifically do you want to know?'],
      affirmMenu: 'Great! 🎯 What would you like to learn about?\n\n💰 **Expenses** - Track your spending\n💳 **Budget** - Set spending limits\n🎯 **Savings** - Create goals\n📊 **Dashboard** - Financial overview\n\nOr just ask me anything!',
      negNo: ['No worries! 😊 Let me know if you change your mind.', 'All good! I\'m here whenever you need help.', 'Totally fine! Anything else I can help with?'],
      negMenu: 'No problem! 😊 I\'m here whenever you need me. Feel free to ask me anything about managing your finances!',
      greeting: ['Hey there! 👋 I\'m KinsenasPH assistant. How can I help you track your finances today?', 'Hi! 😊 What would you like to know about managing your expenses, budget, or savings?', 'Hello! 👋 Ready to take control of your money? Ask me anything!', 'Hey! 🎉 What\'s up? Need help with your finances?'],
      helpMenu: '📚 Here\'s what I can help you with:\n\n💰 **Expenses** - Learn how to track your spending\n💳 **Budget** - Set and manage spending limits\n🎯 **Savings** - Create savings goals and track progress\n📊 **Dashboard** - Understand your financial overview\n\nYou can also ask me:\n• Tips and tricks ("give me a tip")\n• How to use features ("how do I add an expense?")\n• General finance advice\n\nWhat would you like to know?',
      confused: ['Ohhh, my bad! 😅 Let me explain that better. What specifically did you want to know about?', 'Sorry about that! 🙏 I might\'ve been unclear. What do you need help with?', 'Got it, that wasn\'t clear! Let me simplify: Do you want to learn about 💰 Expenses, 💳 Budget, 🎯 Savings, or 📊 Dashboard?', 'No worries! 😊 Let\'s start over - what\'s your main question about managing your money?'],
      thanks: ['You\'re welcome! Happy to help! 😊', 'Anytime! That\'s what I\'m here for! 💪', 'Thanks for using KinsenasPH! Anything else I can help with?', 'My pleasure! Let me know if you need anything else! 🙌'],
      pleasantry: ['I\'m doing great, thanks for asking! 😄 How about you? Need help with anything?', 'Awesome! Ready to help you with your finances! 💪', 'Great day indeed! What can I help you with today?', 'Living the dream! Now let\'s manage your money wisely! 🎯'],
      random: ['That\'s an interesting question! 🤔 Honestly, I\'m a finance specialist, so I\'m best with money stuff. But I\'m curious - are you trying to improve your spending habits? 💰', 'Cool question! 💭 While I\'m focused on helping you manage money, I\'m here if you want to discuss budgeting, expenses, or savings goals!', 'You\'ve got me thinking! 🧠 I\'m specialized in finances, but I love the curiosity. Want to learn how to track your expenses better?', 'Interesting take! 👍 I\'m really your personal finance buddy though. Want help with expense tracking, budgeting, or savings?', 'I see where you\'re going! 🎯 For bigger life questions, you might need a different expert. But for money management, I\'m your person! Need help?'],
    },
    tl: {
      placeholder: 'Tanong mo lang ako...',
      suggestionsTitle: '🎯 Ano ang gusto mo malaman?',
      suggestionsDesc: 'I-click ang tanong o tanong mo lang ako!',
      howToAdd: 'Paano magdagdag ng gastos?',
      whatIsBudget: 'Ano ang badyet?',
      howToSave: 'Paano gumawa ng savings goal?',
      dashboardHelp: 'Explain ang dashboard',
      viewTips: 'Bigay money tip',
      affirmGreat: ['Ang galing! 🚀 Tayo na!', 'Perpekto! 💪 Ayos yan!', 'Maganda ang pili! 👍 Ano ba ang gusto mo malaman?'],
      affirmMenu: 'Maganda! 🎯 Ano ang gusto mo matuto?\n\n💰 **Gastos** - Subaybayan ang iyong gasto\n💳 **Badyet** - Itakda ang hangganan\n🎯 **Ipon** - Gumawa ng layunin\n📊 **Dashboard** - Financial overview\n\nO tanong mo lang ako ng ano man!',
      negNo: ['Walang problema! 😊 Paalam kung magbabago ka ng isip.', 'Okay lang yan! Nandito ako kahit kailan kailangan mo.', 'Sige! May iba pa ba akong matutulungan?'],
      negMenu: 'Okey lang yan! 😊 Nandito ako palagi para tumulong. Pwede mo akong tanungin tungkol sa pera!',
      greeting: ['Hey! 👋 Ako ang KinsenasPH assistant. Paano ka matutulungan sa iyong finances ngayon?', 'Hi! 😊 Ano ang gusto mo malaman tungkol sa gastos, badyet, o ipon?', 'Hello! 👋 Handa na bang kontrolin ang pera mo? Tanong mo lang ako!', 'Hey! 🎉 Ano ang kwento? Kailangan mo ng tulong?'],
      helpMenu: '📚 Ito ang matutulungan kita:\n\n💰 **Gastos** - Matuto kung paano subaybayan ang gastos\n💳 **Badyet** - Itakda at pamahalaan ang hangganan\n🎯 **Ipon** - Gumawa ng savings goals\n📊 **Dashboard** - Makita ang financial overview\n\nPuede rin kang magtanong:\n• Tips at tricks ("bigay tip")\n• Paano gamitin ("paano magdagdag ng gastos?")\n• Financial advice\n\nAno ang gusto mo malaman?',
      confused: ['Ohhh, sorry! 😅 Paliwanag ko na medyo maayos. Ano ba ang specific na gusto mo malaman?', 'Pasensya! 🙏 Parang hindi jelas yung sabi ko. Ano ang kailangan mo?', 'Nakuha ko! Hindi malinaw! Gusto mo ba malaman tungkol sa 💰 Gastos, 💳 Badyet, 🎯 Ipon, o 📊 Dashboard?', 'Okay lang! 😊 Magsimula ulit - ano ang main question mo tungkol sa pera?'],
      thanks: ['Welcome! Happy to help! 😊', 'Anytime! Dito para sa iyo kami! 💪', 'Thanks sa paggamit ng KinsenasPH! May iba pang matutulungan?', 'With pleasure! Sabihin mo lang kung kailangan mo pa! 🙌'],
      pleasantry: ['Okay jama, thanks sa tanong! 😄 Ikaw? Kailangan mo ng tulong?', 'Awesome! Handa na akong tumulong sa finances mo! 💪', 'Magandang araw talaga! Ano ang tulong ko ngayon?', 'Living the dream! Ayon magsimula na sa money management! 🎯'],
      random: ['Interesting! 🤔 Finance specialist lang ako, kaya gastos ang expertise ko. Gusto mo ba mag-improve sa spending habits? 💰', 'Cool question! 💭 Finance focused ako, pero willing mag-usap tungkol sa badyet, gastos, o ipon!', 'Naisip mo yan! 🧠 Finance specialist ako, pero gusto mo ba matuto kung paano subaybayan ang gastos?', 'Interesting yan! 👍 Finance buddy mo lang ako. Gusto mo ba ng tulong sa gastos, badyet, o ipon?', 'Nakuha ko! 🎯 Para sa bigger life questions, mas kailangan mo iba. Pero money management, nandito ako! Help?'],
    },
  };

  const t = (key) => translations[language][key];

  // ===== MACHINE LEARNING FEATURES =====
  
  // Load user profile from localStorage (learns from previous sessions)
  useEffect(() => {
    const saved = localStorage.getItem('chatbotUserProfile');
    if (saved) {
      setUserProfile(JSON.parse(saved));
    }
  }, []);

  // Save user profile to localStorage
  const saveUserProfile = (newProfile) => {
    setUserProfile(newProfile);
    localStorage.setItem('chatbotUserProfile', JSON.stringify(newProfile));
  };

  // Track topics user asks about (learns interests)
  const trackTopicInterest = (topic) => {
    setUserProfile(prev => {
      const updated = {
        ...prev,
        topicsAsked: {
          ...prev.topicsAsked,
          [topic]: (prev.topicsAsked[topic] || 0) + 1,
        },
        totalMessages: prev.totalMessages + 1,
        lastVisit: new Date().toISOString(),
      };
      saveUserProfile(updated);
      return updated;
    });
  };

  // Get user's top interests (for personalization)
  const getTopInterests = () => {
    const topics = userProfile.topicsAsked || {};
    return Object.entries(topics)
      .sort(([, a], [, b]) => b - a)
      .map(([topic]) => topic)
      .slice(0, 3);
  };

  // Suggest next relevant topic based on what they've learned
  const suggestNextTopic = () => {
    const topInterests = getTopInterests();
    const allTopics = ['expenses', 'budget', 'savings', 'dashboard'];
    const notAsked = allTopics.filter(t => !topInterests.includes(t));
    
    if (notAsked.length > 0) {
      return notAsked[0];
    }
    return allTopics[Math.floor(Math.random() * allTopics.length)];
  };

  // Get personalized greeting based on usage
  const getPersonalizedGreeting = () => {
    const total = userProfile.totalMessages || 0;
    const topInterests = getTopInterests();

    if (total === 0) {
      // First time
      return language === 'en' 
        ? "Welcome! 👋 I'm excited to help you master your finances!" 
        : "Welcome! 👋 Excited akong tumulong sa'yo!";
    } else if (total < 5) {
      // Early stage
      return language === 'en'
        ? `Good to see you again! 🎯 Want to continue learning about ${topInterests[0] || 'finances'}?`
        : `Good to see you again! 🎯 Gusto mo bang matuto pa tungkol sa ${topInterests[0] || 'pera'}?`;
    } else if (total < 15) {
      // Regular user
      return language === 'en'
        ? `You're doing great! 💪 Let's dive deeper into ${topInterests[0] || 'your finances'}.`
        : `Ang galing mo na! 💪 Let's dive deeper into ${topInterests[0] || 'pera'}.`;
    } else {
      // Power user
      return language === 'en'
        ? `Welcome back, finance master! 🌟 Ready to level up?`
        : `Welcome back! 🌟 Ready na ba para sa next level?`;
    }
  };

  // Fuzzy string matching for better intent detection
  const calculateSimilarity = (str1, str2) => {
    const s1 = str1.toLowerCase();
    const s2 = str2.toLowerCase();
    let matches = 0;
    for (let i = 0; i < Math.min(s1.length, s2.length); i++) {
      if (s1[i] === s2[i]) matches++;
    }
    return matches / Math.max(s1.length, s2.length);
  };

  // Initialize greeting message when chatbot opens
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const personalizedGreeting = getPersonalizedGreeting();
      setMessages([{ type: 'bot', text: personalizedGreeting }]);
      setShowSuggestions(true); // Show suggestions on first open
    }
  }, [isOpen]);

  // Handle quick suggestion click
  const handleQuickSuggestion = (suggestionText) => {
    setInput(suggestionText);
    setShowSuggestions(false);
    // Auto-send after a brief delay
    setTimeout(() => {
      const userMsg = suggestionText;
      setMessages(prev => [...prev, { type: 'user', text: userMsg }]);
      setTimeout(() => {
        const intent = analyzeUserIntent(userMsg);
        const botResponse = generateContextualResponse(userMsg, intent, intent.category);
        setMessages(prev => [...prev, { type: 'bot', text: botResponse }]);
        setInput('');
      }, 700);
    }, 200);
  };

  // System knowledge base
  const SYSTEM_KNOWLEDGE = {
    expenses: {
      keywords: ['expense', 'gastos', 'spending', 'igastos', 'bili', 'bayad'],
      features: [
        'Add expenses to any category (Food, Transport, Utilities, Entertainment, etc.)',
        'View all your expenses in the Expenses page sorted by date',
        'Filter expenses by category to see spending patterns',
        'Delete expenses if you made a mistake',
      ],
      tips: [
        'Log expenses immediately after spending - you won\'t forget that way!',
        'Be consistent with categories so patterns are clear',
        'Check your spending regularly to catch any leaks',
        'Daily logging helps you realize where money actually goes',
      ],
    },
    budget: {
      keywords: ['budget', 'badyet', 'limit', 'allocation', 'balance'],
      features: [
        'Set monthly budgets per category based on your expected spending',
        'Your budgets appear on the Dashboard with progress bars',
        'See how much you\'ve spent vs allocated in each category',
        'Adjust budgets anytime if your needs change',
      ],
      tips: [
        'Use the 50/30/20 rule: 50% needs, 30% wants, 20% savings',
        'Set budgets slightly lower than expected to build a buffer',
        'Review budgets monthly and adjust based on real spending',
        'Staying under budget = more money for savings!',
      ],
    },
    savings: {
      keywords: ['saving', 'ipon', 'goal', 'layaway', 'goals'],
      features: [
        'Create multiple savings goals (emergency fund, vacation, car, etc)',
        'Track progress toward each goal with visual bars',
        'Add contributions to goals anytime from the Savings page',
        'Delete goals you no longer need',
      ],
      tips: [
        'Set specific goals with target amounts - vague goals don\'t work',
        'Break big goals into smaller milestones for motivation',
        'Add to savings even if small amounts - consistency beats big amounts',
        'Celebrate when you hit a milestone - you earned it!',
      ],
    },
    dashboard: {
      keywords: ['dashboard', 'overview', 'summary', 'kita', 'chart', 'graph'],
      features: [
        'See your balance, period spent, and budget summary at a glance',
        'Visual charts break down spending by category',
        'Compare your spending vs budget targets',
        'Get an overview of your financial health',
      ],
      tips: [
        'Check dashboard daily to stay on top of your finances',
        'The pie chart shows which categories eat most of your budget',
        'Use dashboard to identify unusual spending patterns early',
        'Dashboard is your financial control center!',
      ],
    },
    general: {
      keywords: ['how', 'what', 'why', 'way', 'work', 'feature', 'help'],
      info: [
        'I\'m here to help you understand KinsenasPH and manage your money better',
        'The app has 4 main sections: Dashboard (overview), Expenses (tracking), Budget (planning), Savings (goals)',
        'Everything syncs automatically - your data is saved in your local storage',
        'Switch between light/dark mode using the sun/moon icon at the top',
      ],
    },
  };

  const analyzeUserIntent = (userMsg) => {
    const msgLower = userMsg.toLowerCase();
    
    // Detect greetings and small talk
    const greetings = {
      isGreeting: /(hey|hi|hello|greetings|buenos|magandang|kumusta|papano)(?!\s*question|\s*add|\s*expense|\s*budget)/i.test(msgLower),
      isThankYou: /(thanks|thank you|salamat|maraming salamat|thanks a lot)/i.test(msgLower),
      isPleasantry: /(how are you|kaya mo|feeling good|good day|maganda ang araw)/i.test(msgLower),
      isAffirmative: /^(yes|yep|yeah|sure|ok|okay|oo|okey|siguro|pwede|can|ksnd|sige)$/i.test(msgLower),
      isNegative: /^(no|nope|nah|hindi|di|hindi na)$/i.test(msgLower),
    };

    // Detect specific intents
    const intents = {
      isHelpMenu: /(^help$|^help\s|menu|commands|what can you|ano pwede mo|anu ang pwede)/i.test(msgLower),
      isConfused: /(huh|what|eh|sorry|say again|repeat|ulit|ano|ano ulit|didn't understand|hindi ko gets)/i.test(msgLower),
      isPurchaseIntent: /(can i buy|can i afford|can i spend|pwede ko bang bumili|kaya ko ba|afford|bilhin ko ba|makakabili ba|allow ba|sufficient ba)/i.test(msgLower),
      askingHow: /(how|paano|saan|nasaan)/i.test(msgLower),
      askingWhat: /(what|ano|alin)/i.test(msgLower),
      asking_why: /(why|bakit)/i.test(msgLower),
      asking_tips: /(tip|advice|tulung|suggestion|trick|tutorial)/i.test(msgLower),
      asking_problem: /(can't|cannot|hindi|error|problem|issue|bug|hindi gumagana|not working)/i.test(msgLower),
      actionIntent: /(add|create|delete|remove|set|update)/i.test(msgLower),
      ...greetings,
    };

    // Categorize by topic
    let category = 'general';
    
    if (SYSTEM_KNOWLEDGE.expenses.keywords.some(k => msgLower.includes(k))) {
      category = 'expenses';
    } else if (SYSTEM_KNOWLEDGE.budget.keywords.some(k => msgLower.includes(k))) {
      category = 'budget';
    } else if (SYSTEM_KNOWLEDGE.savings.keywords.some(k => msgLower.includes(k))) {
      category = 'savings';
    } else if (SYSTEM_KNOWLEDGE.dashboard.keywords.some(k => msgLower.includes(k))) {
      category = 'dashboard';
    }

    // Extract amount if purchase intent - handle k suffix (2k, 2.5k, 3000)
    let purchaseAmount = null;
    if (intents.isPurchaseIntent) {
      // Try to match numbers with k suffix first: 2k, 2.5k, 3K
      let amountMatch = userMsg.match(/(\d+(?:\.\d+)?)[kK]/);
      if (amountMatch) {
        purchaseAmount = parseFloat(amountMatch[1]) * 1000;
      } else {
        // Try regular number with commas: 2000, 2,000, 1,500.50
        amountMatch = userMsg.match(/(\d+(?:,\d{3})*(?:\.\d{1,2})?)/);
        if (amountMatch) {
          purchaseAmount = parseFloat(amountMatch[1].replace(/,/g, ''));
        }
      }
    }

    return { intents, category, purchaseAmount };
  };

  // Get user's current balance from localStorage (budget - total expenses)
  const getUserBalance = () => {
    try {
      // Get current user from session
      const currentUsername = localStorage.getItem('kinsenas_session');
      if (!currentUsername) return 0;

      // Get all users data
      const users = JSON.parse(localStorage.getItem('kinsenas_users') || '{}');
      const userData = users[currentUsername];
      
      if (!userData) return 0;

      // Get current kinsenas period
      const today = new Date();
      const day = today.getDate();
      const month = today.getMonth();
      const year = today.getFullYear();
      const lastDay = new Date(year, month + 1, 0).getDate();

      let kinsenaStart, kinsenaEnd;
      if (day <= 15) {
        kinsenaStart = new Date(year, month, 1);
        kinsenaEnd = new Date(year, month, 15);
      } else {
        kinsenaStart = new Date(year, month, 16);
        kinsenaEnd = new Date(year, month, lastDay);
      }

      // Normalize kinsenas dates (remove time part)
      kinsenaStart = new Date(kinsenaStart.getFullYear(), kinsenaStart.getMonth(), kinsenaStart.getDate());
      kinsenaEnd = new Date(kinsenaEnd.getFullYear(), kinsenaEnd.getMonth(), kinsenaEnd.getDate());

      // Calculate total expenses in current kinsenas
      const userBudget = userData.budget || 0;
      const expenses = userData.expenses || [];
      
      let totalKinsenas = 0;
      expenses.forEach(expense => {
        // Parse expense date (YYYY-MM-DD format)
        const [expYear, expMonth, expDay] = expense.date.split('-').map(Number);
        const expenseDate = new Date(expYear, expMonth - 1, expDay);
        
        if (expenseDate >= kinsenaStart && expenseDate <= kinsenaEnd) {
          totalKinsenas += Number(expense.amount || 0);
        }
      });

      // Balance = Budget - Total Expenses in current kinsenas
      const balance = userBudget - totalKinsenas;
      return Math.max(balance, 0); // Return 0 if negative
    } catch (e) {
      console.log('Could not fetch balance:', e);
      return 0;
    }
  };

  // Record purchase expense to localStorage (with balance check)
  const recordPurchaseExpense = (amount) => {
    try {
      const currentUsername = localStorage.getItem('kinsenas_session');
      if (!currentUsername) return { success: false, reason: 'notLoggedIn' };

      const users = JSON.parse(localStorage.getItem('kinsenas_users') || '{}');
      const userData = users[currentUsername];
      
      if (!userData) return { success: false, reason: 'noUser' };

      // Check if amount exceeds current balance
      const currentBalance = getUserBalance();
      
      // If balance is 0 or negative, don't allow
      if (currentBalance <= 0) {
        return { success: false, reason: 'noBudget' };
      }
      
      if (amount > currentBalance) {
        return { success: false, reason: 'exceeds', shortage: amount - currentBalance };
      }

      // Create expense entry
      const today = new Date();
      const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
      
      if (!userData.expenses) userData.expenses = [];
      
      userData.expenses.push({
        id: Date.now().toString(),
        date: dateStr,
        amount: Number(amount),
        category: 'Other',
        description: 'Chatbot Purchase'
      });

      // Save updated users
      users[currentUsername] = userData;
      localStorage.setItem('kinsenas_users', JSON.stringify(users));
      
      return { success: true };
    } catch (e) {
      console.log('Could not record expense:', e);
      return { success: false, reason: 'error' };
    }
  };

  // Get alternative suggestion if purchase is close to affordable
  const getSuggestion = (purchaseAmount, balance) => {
    const shortage = purchaseAmount - balance;
    if (shortage > 0 && shortage <= (purchaseAmount * 0.25)) {
      // Suggest a discounted alternative (25% off)
      const discountedPrice = Math.round(purchaseAmount * 0.75);
      return language === 'en' 
        ? `Or, look for a similar item at ₱${discountedPrice.toLocaleString()} (25% cheaper)?`
        : `O, maghanap ng similar pero ₱${discountedPrice.toLocaleString()} lang (25% cheaper)?`;
    }
    return null;
  };

  const generateContextualResponse = (userMsg, intent, category) => {
    const { intents, purchaseAmount } = intent;
    const knowledge = SYSTEM_KNOWLEDGE[category] || SYSTEM_KNOWLEDGE.general;
    
    // Get last bot and user messages for context
    const lastBotMessage = messages.length > 0 ? messages[messages.length - 1]?.text || '' : '';
    const lastUserMessage = messages.length > 1 ? messages[messages.length - 2]?.text || '' : '';
    
    // Response based on intent and category
    let response = '';

    // Handle follow-up clarifications (user clarifies an amount after previous purchase message)
    // E.g., "i mean worth 2000" after saying "2k"
    if (intents.isPurchaseIntent && purchaseAmount && lastBotMessage.includes('interesting question')) {
      const currentBalance = getUserBalance();
      const canAfford = currentBalance >= purchaseAmount;
      const remainingBalance = currentBalance - purchaseAmount;

      if (canAfford) {
        response = language === 'en'
          ? `✅ **Got it! You CAN afford ₱${purchaseAmount.toLocaleString()}!**\n\n💰 **Current Balance:** ₱${currentBalance.toLocaleString()}\n💸 **Your Purchase:** ₱${purchaseAmount.toLocaleString()}\n📊 **You'll Have Left:** ₱${remainingBalance.toLocaleString()}\n\nWant me to record this expense?`
          : `✅ **Nakuha ko! Kaya mo yan - ₱${purchaseAmount.toLocaleString()}!**\n\n💰 **Current Balance:** ₱${currentBalance.toLocaleString()}\n💸 **Bili:** ₱${purchaseAmount.toLocaleString()}\n📊 **Maiiwan:** ₱${remainingBalance.toLocaleString()}\n\nI-record ko na?`;
      } else {
        const shortage = purchaseAmount - currentBalance;
        response = language === 'en'
          ? `❌ **I see - you'd need ₱${purchaseAmount.toLocaleString()}, but your balance is ₱${currentBalance.toLocaleString()}.**\n\n📉 **Short by:** ₱${shortage.toLocaleString()}\n\n💡 Save up a bit more or look for something cheaper! I'm here to help you budget smartly.`
          : `❌ **Oo, kailangan mo ₱${purchaseAmount.toLocaleString()}, pero balance mo lang ₱${currentBalance.toLocaleString()}.**\n\n📉 **Kulang:** ₱${shortage.toLocaleString()}\n\n💡 Magtipid pa o maghanap ng mas murang option!`;
      }
    }
    // Handle purchase/affordability intent first
    else if (intents.isPurchaseIntent && purchaseAmount) {
      const currentBalance = getUserBalance();
      const canAfford = currentBalance >= purchaseAmount;
      const remainingBalance = currentBalance - purchaseAmount;

      if (canAfford) {
        response = language === 'en'
          ? `✅ **Yes, you can afford this!**\n\n💰 **Current Balance:** ₱${currentBalance.toLocaleString()}\n💸 **Purchase Amount:** ₱${purchaseAmount.toLocaleString()}\n📊 **Remaining:** ₱${remainingBalance.toLocaleString()}\n\nWould you like me to record this expense so your balance updates? Just say "yes" and I'll log it for you!`
          : `✅ **Pwede! Kaya mo yan!**\n\n💰 **Current Balance:** ₱${currentBalance.toLocaleString()}\n💸 **Bili:** ₱${purchaseAmount.toLocaleString()}\n📊 **Maiiwan:** ₱${remainingBalance.toLocaleString()}\n\nGusto mo nang i-record to para ma-update ang balance mo?`;
      } else {
        const shortage = purchaseAmount - currentBalance;
        const suggestion = getSuggestion(purchaseAmount, currentBalance);
        const sugText = suggestion ? `\n${suggestion}` : '';
        
        response = language === 'en'
          ? `❌ **You're ₱${shortage.toLocaleString()} short right now.**\n\n💰 **Balance:** ₱${currentBalance.toLocaleString()}\n💸 **Need:** ₱${purchaseAmount.toLocaleString()}\n📉 **Short:** ₱${shortage.toLocaleString()}${sugText}\n\n💡 Save a bit more, or I can help you set a savings goal!`
          : `❌ **Kulang ka ng ₱${shortage.toLocaleString()}.**\n\n💰 **Balance:** ₱${currentBalance.toLocaleString()}\n💸 **Kailangan:** ₱${purchaseAmount.toLocaleString()}\n📉 **Kulang:** ₱${shortage.toLocaleString()}${sugText}\n\n💡 Magtipid pa o may savings goal mo?`;
      }
    }
    // Handle simple affirm/deny responses contextually
    else if (intents.isAffirmative && (lastBotMessage.includes('Would you like me to record') || lastBotMessage.includes('Want me to record') || lastBotMessage.includes('I-record'))) {
      // User confirmed to record the purchase - extract amount from message history
      // Try multiple patterns to find the amount
      const patterns = [
        /Purchase.*₱([\d,]+)/,
        /Bili.*₱([\d,]+)/,
        /Your Purchase.*₱([\d,]+)/,
        /You'll Have Left.*₱([\d,]+)/
      ];
      
      let amount = null;
      for (let pattern of patterns) {
        const match = lastBotMessage.match(pattern);
        if (match) {
          amount = parseFloat(match[1].replace(/,/g, ''));
          break;
        }
      }
      
      if (amount) {
        const result = recordPurchaseExpense(amount);
        
        if (result.success) {
          const newBalance = getUserBalance();
          response = language === 'en'
            ? `✅ **Perfect!** Expense recorded! 📊\n\n-₱${amount.toLocaleString()} 💸\n**New Balance:** ₱${newBalance.toLocaleString()}\n\nNeed help with anything else?`
            : `✅ **Tapos na!** Na-record ang gastos! 📊\n\n-₱${amount.toLocaleString()} 💸\n**New Balance:** ₱${newBalance.toLocaleString()}\n\nAno pa ba?`;
        } else if (result.reason === 'exceeds') {
          const shortage = result.shortage;
          response = language === 'en'
            ? `❌ **Wait!** You're only ₱${shortage.toLocaleString()} short now!\n\nCheck your balance first. Maybe wait for payday or reduce the amount?`
            : `❌ **Pera lang!** Kulang ka ng ₱${shortage.toLocaleString()}!\n\nCheck balance mo muna. Sublian mo na lang after payday!`;
        } else {
          response = language === 'en'
            ? `❌ **Oops!** Couldn't save the expense. Try again?`
            : `❌ **Ay!** Hindi ma-save. Subukan ulit?`;
        }
      }
    }
    else if (intents.isAffirmative && lastBotMessage.includes('Need help')) {
      response = t('affirmMenu');
    }
    else if (intents.isNegative && lastBotMessage.includes('Need help')) {
      response = t('negMenu');
    }
    else if (intents.isAffirmative) {
      const affirmResponses = t('affirmGreat');
      response = affirmResponses[Math.floor(Math.random() * affirmResponses.length)];
    }
    else if (intents.isNegative) {
      const negResponses = t('negNo');
      response = negResponses[Math.floor(Math.random() * negResponses.length)];
    }
    // Handle greetings
    else if (intents.isGreeting) {
      const greetingResponses = t('greeting');
      response = greetingResponses[Math.floor(Math.random() * greetingResponses.length)];
    }
    else if (intents.isHelpMenu) {
      response = t('helpMenu');
    }
    else if (intents.isConfused) {
      const confusedResponses = t('confused');
      response = confusedResponses[Math.floor(Math.random() * confusedResponses.length)];
    }
    else if (intents.isThankYou) {
      const thankResponses = t('thanks');
      response = thankResponses[Math.floor(Math.random() * thankResponses.length)];
    }
    else if (intents.isPleasantry) {
      const pleasantryResponses = t('pleasantry');
      response = pleasantryResponses[Math.floor(Math.random() * pleasantryResponses.length)];
    }
    else if (intents.askingHow) {
      if (category === 'expenses') {
        response = `You can add expenses from the Expenses page by clicking "+ Add" button. Choose a category, enter the amount, add a description, and save. Your expenses show up immediately with filters to organize them!`;
      } else if (category === 'budget') {
        response = `Set budgets in the Budget page - decide how much to spend per category monthly. The dashboard shows your progress. When you're near the limit, you'll see it visually so you can adjust your spending!`;
      } else if (category === 'savings') {
        response = `Create a savings goal with a target amount in the Savings page. Then regularly add money to it. You'll see a progress bar showing how close you are to your goal. Multiple goals help you prioritize what matters most!`;
      } else if (category === 'dashboard') {
        response = `Your dashboard shows: total balance at top, a pie chart of your spending by category, and budget progress bars. It's your financial snapshot - check it often to stay aware of your spending patterns!`;
      } else {
        response = `I can help you with: 📊 Dashboard (overview), 💰 Expenses (tracking your spendings), 💳 Budget (planning limits), and 🎯 Savings (goals). What would you like to learn about?`;
      }
    } else if (intents.askingWhat) {
      if (category === 'expenses') {
        response = `Expenses are all the money you spend. Track them by category here so you understand your spending patterns. The more detailed you log, the better insights you get!`;
      } else if (category === 'budget') {
        response = `A budget is your spending plan - you decide how much to spend in each category monthly. It helps you control spending and make sure you're not exceeding your means. Think of it as guardrails for your money!`;
      } else if (category === 'savings') {
        response = `Savings goals are targets you set (like "₱50k emergency fund" or "₱20k vacation"). You add money to them over time. It motivates you because you see progress toward something important!`;
      } else {
        response = `KinsenasPH is your personal finance app! It helps you: track what you spend, plan budgets, and save for goals. Everything is saved locally in your device.`;
      }
    } else if (intents.asking_tips) {
      const tips = knowledge.tips || knowledge.features || [];
      const randomTip = tips[Math.floor(Math.random() * tips.length)];
      response = `💡 ${randomTip}`;
    } else if (intents.asking_problem) {
      response = `I'm sorry you're having trouble! For technical issues, try: refreshing the page, clearing your browser cache, or logging out and back in. If it persists, check that your browser supports local storage. What specific problem are you facing?`;
    } else if (intents.actionIntent) {
      if (category === 'expenses') {
        response = `Try going to the Expenses page and clicking the "+ Add" button. Fill in the amount, pick a category, and add a description. It'll appear in your list right away!`;
      } else if (category === 'budget') {
        response = `Head to the Budget page to set your category limits. You can adjust them anytime - just enter new amounts and save. The dashboard will show your progress!`;
      } else if (category === 'savings') {
        response = `Go to Savings page to create a goal. Enter the goal name, target amount, and current savings. Then you can add contributions as you save money!`;
      } else {
        response = `Which feature would you like help with? 💰 Expenses, 💳 Budget, 🎯 Savings, or 📊 Dashboard? I can walk you through it!`;
      }
    } else {
      // General response based on category - with learning context
      // If user has asked about this category before, give more specific info
      const isRepeatCategory = conversationContext.lastCategory === category;
      
      if (category !== 'general' && knowledge.features) {
        // Provide feature-related info if they mentioned a specific category
        const feature = knowledge.features[Math.floor(Math.random() * knowledge.features.length)];
        response = `${feature}`;
      } else if (category !== 'general' && knowledge.info) {
        response = knowledge.info[Math.floor(Math.random() * knowledge.info.length)];
      } else {
        // Fallback for random questions - be more conversational and adaptive
        const randomResponses = t('random');
        let baseResponse = randomResponses[Math.floor(Math.random() * randomResponses.length)];
        
        // Add adaptive follow-ups based on conversation history
        if (messages.length > 3) {
          const adaptiveFollowUps = [
            language === 'en' ? '\n\nBy the way, how are you feeling about your current spending? Too high? Too low?' : '\n\nBTW, paano ka feel sa current spending mo? Sobra o okay lang?',
            language === 'en' ? '\n\nCurious - do you track your expenses regularly? It really helps!' : '\n\nBTW - regular ka ba nag-track ng expenses? Big difference yan!',
            language === 'en' ? '\n\nOne tip: checking your dashboard weekly helps you stay on track!' : '\n\nOne thing: tingnan mo dashboard minsan - big help yan!'
          ];
          if (Math.random() > 0.5) {
            baseResponse += adaptiveFollowUps[Math.floor(Math.random() * adaptiveFollowUps.length)];
          }
        }
        response = baseResponse;
      }
    }

    // Add personalized follow-up suggestion based on learning
    const topInterests = getTopInterests();
    const suggestedTopic = suggestNextTopic();
    const topicEmojis = { expenses: '💰', budget: '💳', savings: '🎯', dashboard: '📊' };

    if (messages.length > 6 && Math.random() > 0.6) { // Smart suggestion (30% chance after 6+ messages)
      if (suggestedTopic && !topInterests.includes(suggestedTopic)) {
        const emoji = topicEmojis[suggestedTopic] || '💡';
        const suggestion = language === 'en' 
          ? `\n\n💡 **Pro tip:** Since you're learning about ${topInterests[0] || 'finances'}, you might also benefit from ${emoji} ${suggestedTopic}!`
          : `\n\n💡 **Pro tip:** Since nag-focus ka sa ${topInterests[0] || 'finances'}, maybe try ${emoji} ${suggestedTopic} din!`;
        response += suggestion;
      }
    }

    return response;
  };

  const getResponse = (userMsg) => {
    const intent = analyzeUserIntent(userMsg);
    const response = generateContextualResponse(userMsg, intent, intent.category);
    
    // Update conversation context (learns from conversation)
    setConversationContext(prev => ({
      ...prev,
      lastCategory: intent.category,
      lastIntents: intent.intents,
      messageCount: (prev.messageCount || 0) + 1,
      topics: [...(prev.topics || []), intent.category],
    }));

    // Track user interest for ML
    if (intent.category && intent.category !== 'general') {
      trackTopicInterest(intent.category);
    }

    return response;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { type: 'user', text: userMsg }]);

    // Simulate thinking/typing delay
    setTimeout(() => {
      const botResponse = getResponse(userMsg);
      setMessages(prev => [...prev, { type: 'bot', text: botResponse }]);
    }, 700);

    setInput('');
  };

  const handleQuickTip = () => {
    // Smart tip: prioritize topics user cares about
    const topInterests = getTopInterests();
    let selectedTopic;

    if (topInterests.length > 0 && Math.random() > 0.3) {
      // 70% chance to get tip from favorite topic
      selectedTopic = topInterests[Math.floor(Math.random() * topInterests.length)];
    } else {
      // 30% chance to discover new topic
      const allTopics = ['expenses', 'budget', 'savings', 'dashboard'];
      selectedTopic = allTopics[Math.floor(Math.random() * allTopics.length)];
    }

    const tips = SYSTEM_KNOWLEDGE[selectedTopic]?.tips || [];
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    
    setMessages(prev => [...prev, { type: 'bot', text: `💡 ${randomTip}` }]);
    trackTopicInterest(selectedTopic);
  };

  return (
    <>
      {/* Chatbot toggle button */}
      <button
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        title="Open chatbot"
      >
        💬
      </button>

      {/* Chatbot window */}
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <h3>KinsenasPH Guide</h3>
            <div className="chatbot-header-controls">
              <button
                className={`lang-btn ${language === 'en' ? 'active' : ''}`}
                onClick={() => setLanguage('en')}
                title="English"
              >
                EN
              </button>
              <button
                className={`lang-btn ${language === 'tl' ? 'active' : ''}`}
                onClick={() => setLanguage('tl')}
                title="Tagalog"
              >
                TL
              </button>
              <button
                className="chatbot-close"
                onClick={() => setIsOpen(false)}
                title="Close"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Suggestions Modal - Shows Throughout Conversation */}
          {showSuggestions && (
            <div className="chatbot-suggestions-overlay">
              <div className="chatbot-suggestions">
                <div className="suggestions-header">
                  <h4>{messages.length < 3 ? t('suggestionsTitle') : '💡 Quick Actions'}</h4>
                  <p>{messages.length < 3 ? t('suggestionsDesc') : 'What would you like to do?'}</p>
                  <button 
                    className="suggestions-close"
                    onClick={() => setShowSuggestions(false)}
                  >
                    ✕
                  </button>
                </div>
                <div className="suggestions-grid">
                  <button
                    className="suggestion-btn"
                    onClick={() => handleQuickSuggestion(t('howToAdd'))}
                  >
                    <span className="emoji">💰</span>
                    {t('howToAdd')}
                  </button>
                  <button
                    className="suggestion-btn"
                    onClick={() => handleQuickSuggestion(t('whatIsBudget'))}
                  >
                    <span className="emoji">💳</span>
                    {t('whatIsBudget')}
                  </button>
                  <button
                    className="suggestion-btn"
                    onClick={() => handleQuickSuggestion(t('howToSave'))}
                  >
                    <span className="emoji">🎯</span>
                    {t('howToSave')}
                  </button>
                  <button
                    className="suggestion-btn"
                    onClick={() => handleQuickSuggestion(t('dashboardHelp'))}
                  >
                    <span className="emoji">📊</span>
                    {t('dashboardHelp')}
                  </button>
                  <button
                    className="suggestion-btn"
                    onClick={() => handleQuickSuggestion(t('viewTips'))}
                  >
                    <span className="emoji">💡</span>
                    {t('viewTips')}
                  </button>
                  {/* Context-aware suggestions based on conversation */}
                  {messages.length >= 3 && conversationContext.lastCategory && (
                    <>
                      {conversationContext.lastCategory === 'expenses' && (
                        <button
                          className="suggestion-btn"
                          onClick={() => handleQuickSuggestion(language === 'en' ? 'Add an expense now' : 'Magdagdag ng gastos')}
                        >
                          <span className="emoji">➕</span>
                          {language === 'en' ? 'Add an expense now' : 'Magdagdag ng gastos'}
                        </button>
                      )}
                      {conversationContext.lastCategory === 'budget' && (
                        <button
                          className="suggestion-btn"
                          onClick={() => handleQuickSuggestion(language === 'en' ? 'Create a budget' : 'Gumawa ng budget')}
                        >
                          <span className="emoji">💳</span>
                          {language === 'en' ? 'Create a budget' : 'Gumawa ng budget'}
                        </button>
                      )}
                      {conversationContext.lastCategory === 'savings' && (
                        <button
                          className="suggestion-btn"
                          onClick={() => handleQuickSuggestion(language === 'en' ? 'Start a savings goal' : 'Magsimula ng ipon')}
                        >
                          <span className="emoji">🎯</span>
                          {language === 'en' ? 'Start a savings goal' : 'Magsimula ng ipon'}
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="chatbot-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message ${msg.type}`}>
                <div className="message-content">{msg.text}</div>
              </div>
            ))}
          </div>

          <div className="chatbot-input-area">
            <button
              className="quick-tip-btn"
              onClick={handleQuickTip}
              title="Get a random tip"
            >
              💡
            </button>
            <button
              className={`quick-tip-btn suggestions-toggle ${showSuggestions ? 'active' : ''}`}
              onClick={() => setShowSuggestions(!showSuggestions)}
              title="Toggle suggestions"
            >
              💬
            </button>
            <input
              type="text"
              placeholder={t('placeholder')}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              className="chatbot-input"
            />
            <button
              className="chatbot-send"
              onClick={handleSend}
              disabled={!input.trim()}
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
