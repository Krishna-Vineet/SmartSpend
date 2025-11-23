import axios from 'axios';

class MLService {
  constructor() {
    this.apiUrl = process.env.ML_API_URL;
  }

  async processTransactions(transactions) {
    try {
      const processedTransactions = transactions.map(transaction => {
        const category = this.categorizeTransaction(transaction.text);
        // Preserve all existing fields including month
        return {
          ...transaction,
          category,
          month: transaction.month // Ensure month is preserved
        };
      });

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      return processedTransactions;

      // Actual ML API call (commented out for now)
      /*
      const response = await axios.post(this.apiUrl, {
        transactions: transactions
      }, {
        timeout: 30000
      });

      return response.data;
      */
    } catch (error) {
      console.error('ML Service Error:', error);
      
      // Fallback: return transactions with categorized data
      return transactions.map(transaction => ({
        ...transaction,
        category: this.categorizeTransaction(transaction.text),
        month: transaction.month // Ensure month is preserved in fallback
      }));
    }
  }

  categorizeTransaction(text) {
    const lowerText = text.toLowerCase();
    
    // Food & Dining
    if (lowerText.includes('starbucks') || lowerText.includes('coffee') || 
        lowerText.includes('restaurant') || lowerText.includes('cafe') ||
        lowerText.includes('brunch') || lowerText.includes('lunch') ||
        lowerText.includes('dinner') || lowerText.includes('food') ||
        lowerText.includes('pizza') || lowerText.includes('burger') ||
        lowerText.includes('sushi') || lowerText.includes('mexican') ||
        lowerText.includes('italian') || lowerText.includes('chinese') ||
        lowerText.includes('thai') || lowerText.includes('biryani') ||
        lowerText.includes('dosa') || lowerText.includes('idli') ||
        lowerText.includes('subway') || lowerText.includes('buffet') ||
        lowerText.includes('steak') || lowerText.includes('bbq') ||
        lowerText.includes('salad') || lowerText.includes('sandwich') ||
        lowerText.includes('wrap') || lowerText.includes('noodles') ||
        lowerText.includes('pasta') || lowerText.includes('soup') ||
        lowerText.includes('valentine') || lowerText.includes('ganesh') ||
        lowerText.includes('dussehra') || lowerText.includes('diwali')) {
      return 'Food & Dining';
    } 
    // Transportation
    else if (lowerText.includes('uber') || lowerText.includes('taxi') || 
             lowerText.includes('transport') || lowerText.includes('metro') ||
             lowerText.includes('bus') || lowerText.includes('fuel') ||
             lowerText.includes('petrol') || lowerText.includes('cng') ||
             lowerText.includes('auto') || lowerText.includes('parking') ||
             lowerText.includes('ride') || lowerText.includes('travel') ||
             lowerText.includes('flight') || lowerText.includes('train')) {
      return 'Transportation';
    } 
    // Shopping
    else if (lowerText.includes('amazon') || lowerText.includes('shopping') || 
             lowerText.includes('store') || lowerText.includes('mall') ||
             lowerText.includes('clothes') || lowerText.includes('shoes') ||
             lowerText.includes('electronics') || lowerText.includes('phone') ||
             lowerText.includes('accessories') || lowerText.includes('fashion') ||
             lowerText.includes('book') || lowerText.includes('stationery') ||
             lowerText.includes('art') || lowerText.includes('decorations') ||
             lowerText.includes('supplies') || lowerText.includes('flowers') ||
             lowerText.includes('gift') || lowerText.includes('colors') ||
             lowerText.includes('sweets') || lowerText.includes('raincoat') ||
             lowerText.includes('rakhi') || lowerText.includes('holi')) {
      return 'Shopping';
    } 
    // Bills & Utilities
    else if (lowerText.includes('electric') || lowerText.includes('water') || 
             lowerText.includes('bill') || lowerText.includes('internet') ||
             lowerText.includes('mobile') || lowerText.includes('recharge') ||
             lowerText.includes('subscription') || lowerText.includes('netflix') ||
             lowerText.includes('prime') || lowerText.includes('gas') ||
             lowerText.includes('cylinder') || lowerText.includes('rent') ||
             lowerText.includes('maintenance') || lowerText.includes('wifi') ||
             lowerText.includes('service') || lowerText.includes('ac')) {
      return 'Bills & Utilities';
    } 
    // Healthcare
    else if (lowerText.includes('medical') || lowerText.includes('hospital') || 
             lowerText.includes('doctor') || lowerText.includes('medicine') ||
             lowerText.includes('dental') || lowerText.includes('checkup') ||
             lowerText.includes('eye') || lowerText.includes('test') ||
             lowerText.includes('pharmacy') || lowerText.includes('health') ||
             lowerText.includes('fitness') || lowerText.includes('gym') ||
             lowerText.includes('supplements') || lowerText.includes('vitamin') ||
             lowerText.includes('yoga') || lowerText.includes('classes')) {
      return 'Healthcare';
    } 
    // Entertainment
    else if (lowerText.includes('movie') || lowerText.includes('concert') || 
             lowerText.includes('bowling') || lowerText.includes('ticket') ||
             lowerText.includes('game') || lowerText.includes('entertainment') ||
             lowerText.includes('music') || lowerText.includes('streaming') ||
             lowerText.includes('party') || lowerText.includes('event') ||
             lowerText.includes('holiday') || lowerText.includes('vacation') ||
             lowerText.includes('independence') || lowerText.includes('ganesh') ||
             lowerText.includes('teacher') || lowerText.includes('festival')) {
      return 'Entertainment';
    } 
    // Groceries
    else if (lowerText.includes('groceries') || lowerText.includes('vegetables') || 
             lowerText.includes('bigbasket') || lowerText.includes('more') ||
             lowerText.includes('milk') || lowerText.includes('bread') ||
             lowerText.includes('fruits') || lowerText.includes('supermarket')) {
      return 'Groceries';
    } 
    // Income
    else if (lowerText.includes('salary') || lowerText.includes('freelance') || 
             lowerText.includes('investment') || lowerText.includes('returns') ||
             lowerText.includes('cashback') || lowerText.includes('reward') ||
             lowerText.includes('bonus') || lowerText.includes('dividend') ||
             lowerText.includes('credit')) {
      return 'Income';
    } 
    // Education
    else if (lowerText.includes('course') || lowerText.includes('education') || 
             lowerText.includes('tuition') || lowerText.includes('school') ||
             lowerText.includes('college') || lowerText.includes('learning') ||
             lowerText.includes('book') || lowerText.includes('library') ||
             lowerText.includes('fee') || lowerText.includes('online')) {
      return 'Education';
    } 
    // Other
    else {
      return 'Other';
    }
  }
}

export default new MLService();