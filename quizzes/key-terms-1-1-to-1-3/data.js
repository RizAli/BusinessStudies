// Content for the Key Terms Challenge. x:true marks content that is on the worksheets but not named in the current 1BS0 specification.
// TERMS: id, w (worksheet), t (term), d (definition), e (example), alt (other accepted spellings), no (terms too close to use as wrong options)
const TERMS = [
{id:'entrepreneur',w:'1.1',t:'Entrepreneur',d:'A person who organises resources, makes business decisions and takes risks to start and run a business.',e:'Stakhanov, who decides to open his own board game shop.',alt:['entrepeneur','entreprenuer']},
{id:'supplier',w:'1.1',t:'Supplier',d:'A business that sells products or materials to another business.',e:'The company that sells shampoo and hair dye to a hairdresser.'},
{id:'market',w:'1.1',t:'Market',d:'Where buyers and sellers of a product come together to trade.',e:'Hairdressing: everyone buying and selling haircuts in the area.',no:['target','gap','segmentation']},
{id:'competition',w:'1.1',t:'Competition',d:'Other businesses trying to sell similar products to the same customers.',e:'A barber and a mobile hairdresser in the same town as a salon.',alt:['competitors','competitor'],no:['advantage']},
{id:'consumer',w:'1.1',t:'Consumer',d:'The person who uses a good or service, even if somebody else paid for it.',e:'A child whose parent pays for their haircut.',no:['customer','target']},
{id:'customer',w:'1.1',t:'Customer',d:'The person or business that buys a good or service.',e:'A parent who pays for their child’s haircut.',no:['consumer','target']},
{id:'gap',w:'1.1',t:'Gap in the market',d:'A customer need that no existing business is meeting.',e:'A historic town is full of visitors, but nobody offers guided tours.',alt:['market gap','gap in market'],no:['market','target']},
{id:'primary',w:'1.1',t:'Primary research',d:'Collecting new information first-hand for your own purpose.',e:'Asking shoppers to fill in your questionnaire.',alt:['primary market research','field research']},
{id:'secondary',w:'1.1',t:'Secondary research',d:'Using information that somebody else has already collected.',e:'Reading a market report on the internet.',alt:['secondary market research','desk research']},
{id:'franchise',w:'1.1',t:'Franchise',d:'The right to trade using an established business’s name, products and methods, in return for a fee.',e:'Paying to open your own branch of Subway.',alt:['franchising'],no:['brand']},
{id:'added',w:'1.1',t:'Added value',d:'The difference between the selling price of a product and the cost of the materials bought in to make it.',e:'Buying a game for £5 and selling it for £8, which gives you £3 of this.',alt:['adding value','value added'],no:['profit','revenue']},
{id:'target',w:'1.1',t:'Target market',d:'The specific group of customers a business aims its product at.',e:'Blind vegans, if you sell braille vegan recipe books.',no:['market','customer','consumer','segmentation','gap']},
{id:'segmentation',w:'1.1',t:'Market segmentation',d:'Dividing a market into smaller groups of customers with similar needs.',e:'Grouping customers by age, income, location or lifestyle.',alt:['segmentation','market segment'],no:['market','target']},
{id:'range',w:'1.1',t:'Product range',d:'All the different products that a business sells.',e:'A shop that stocks 200 different board games, from dice games to card games.',alt:['range of products']},
{id:'brand',w:'1.1',t:'Brand',d:'A name, logo or image that makes a product recognisable and different from its rivals.',e:'The Nike name and swoosh.',alt:['branding'],no:['trademark','franchise','advantage']},
{id:'goods',w:'1.2',t:'Goods',d:'Physical products that you can touch.',e:'A loaf of bread or a phone.',alt:['good'],no:['range']},
{id:'services',w:'1.2',t:'Services',d:'Things that are done for a customer and cannot be touched.',e:'A haircut or a guided tour.',alt:['service']},
{id:'advantage',w:'1.2',t:'Competitive advantage',d:'Something a business does better than its rivals, which makes customers choose it.',e:'Staying open later than every other shop in the area.',no:['competition','brand']},
{id:'bluesky',w:'1.2',x:true,t:'Blue skies thinking',d:'Coming up with as many creative ideas as possible, with no limits and no judging at first.',e:'A team shouting out any idea for a new product, however strange.',alt:['blue sky thinking','blue skies'],no:['hats','mindmap']},
{id:'hats',w:'1.2',x:true,t:'Thinking hats',d:'A method that looks at a decision from six different points of view, each shown by a colour.',e:'Discussing an idea with the black hat for problems, then the yellow hat for positives.',alt:['six thinking hats','thinking hat'],no:['bluesky','mindmap']},
{id:'mindmap',w:'1.2',x:true,t:'Mind map',d:'A diagram that shows the connections between ideas around a central topic.',e:'Writing “guided tours” in the middle of a page and drawing branches to related ideas.',alt:['mindmap','mind mapping'],no:['bluesky','hats']},
{id:'patent',w:'1.2',x:true,t:'Patent',d:'Legal protection for a new invention, which stops others from making or selling it for a set time.',e:'Protecting the design of a new type of engine.',alt:['patents'],no:[]},
{id:'copyright',w:'1.2',x:true,t:'Copyright',d:'Legal protection for creative work such as music, books and films.',e:'Protecting a song that you have written.',no:[]},
{id:'trademark',w:'1.2',x:true,t:'Trademark',d:'Legal protection for the logo, name or symbol of a business.',e:'Protecting the McDonald’s golden arches.',alt:['trade mark'],no:['brand']},
{id:'finobj',w:'1.3',t:'Financial objective',d:'A target a business sets that is about money.',e:'Surviving the first year, or making £5,000 profit.',alt:['financial objectives','financial aim','financial aims'],no:['profit','revenue']},
{id:'nonfinobj',w:'1.3',t:'Non-financial objective',d:'A target a business sets that is not about money.',e:'Helping others, a personal challenge or being your own boss.',alt:['non financial objectives','non financial aim','non financial aims','nonfinancial objective']},
{id:'fixed',w:'1.3',t:'Fixed costs',d:'Costs that stay the same however much the business produces or sells.',e:'Rent of £10 a day on an ice cream van.',alt:['fixed cost'],no:['total','outflow']},
{id:'variable',w:'1.3',t:'Variable costs',d:'Costs that change as the amount produced or sold changes.',e:'The flour used in each loaf of bread.',alt:['variable cost'],no:['total','outflow']},
{id:'total',w:'1.3',t:'Total costs',d:'Fixed costs added to variable costs.',e:'£10 van rent plus £3.75 for cones and ice cream.',alt:['total cost'],no:['fixed','variable','outflow']},
{id:'revenue',w:'1.3',t:'Revenue',d:'The money a business earns from sales: price × quantity sold.',e:'15 ice creams at £0.75 each, which gives £11.25.',alt:['sales revenue','turnover','total revenue'],no:['inflow','profit']},
{id:'profit',w:'1.3',t:'Profit',d:'What is left when total costs are taken away from revenue.',e:'Revenue of £500 with total costs of £400 leaves £100 of this.',no:['netcash','retained','added','revenue']},
{id:'loss',w:'1.3',t:'Loss',d:'When total costs are higher than revenue.',e:'Revenue of £125 with total costs of £150.',no:['netcash','outflow']},
{id:'inflow',w:'1.3',t:'Cash inflow',d:'Money coming into a business.',e:'Cash from sales, or a bank loan arriving.',alt:['cash inflows','inflow','inflows'],no:['revenue','netcash','loan']},
{id:'outflow',w:'1.3',t:'Cash outflow',d:'Money leaving a business.',e:'Paying wages, rent and suppliers.',alt:['cash outflows','outflow','outflows'],no:['fixed','variable','total','netcash','loss']},
{id:'netcash',w:'1.3',t:'Net cash flow',d:'Cash inflows minus cash outflows over a period of time.',e:'£14,000 in and £18,200 out in September gives −£4,200.',alt:['net cashflow'],no:['profit','loss','inflow','outflow','closing']},
{id:'opening',w:'1.3',t:'Opening balance',d:'The cash a business has at the start of a month. It equals last month’s closing balance.',e:'The −£4,200 that October begins with.',no:['closing']},
{id:'closing',w:'1.3',t:'Closing balance',d:'The cash a business has at the end of a month: opening balance + net cash flow.',e:'−£4,200 at the start of October + £1,300 = −£2,900.',no:['opening','netcash']},
{id:'internal',w:'1.3',t:'Internal finance',d:'Money that comes from inside the business or from its owner.',e:'Personal savings or retained profit.',alt:['internal source of finance','internal sources of finance','internal'],no:['savings','retained']},
{id:'external',w:'1.3',t:'External finance',d:'Money that comes from outside the business.',e:'A loan, an overdraft or a venture capitalist.',alt:['external source of finance','external sources of finance','external'],no:['loan','overdraft','venture','factoring']},
{id:'savings',w:'1.3',t:'Personal savings',d:'The owner’s own money, put into the business.',e:'Hazel putting £50 of his own money into his bread business.',alt:['savings','owners savings'],no:['internal','inflow','retained']},
{id:'venture',w:'1.3',t:'Venture capitalist',d:'An investor who puts money into a risky business in return for a share of it.',e:'A Dragon on Dragons’ Den offering £50,000 for 20% of a company.',alt:['venture capital','venture capitalists'],no:['external']},
{id:'loan',w:'1.3',t:'Loan',d:'A fixed amount borrowed and paid back over an agreed time with interest.',e:'Borrowing £100 from the bank to buy a bread oven.',alt:['bank loan'],no:['external','overdraft','inflow']},
{id:'retained',w:'1.3',t:'Retained profit',d:'Profit from earlier years that is kept and put back into the business.',e:'A café using last year’s profit to buy a new coffee machine.',alt:['retained profits'],no:['profit','internal','savings']},
{id:'overdraft',w:'1.3',t:'Overdraft',d:'Being allowed to spend more than you have in your bank account, up to an agreed limit.',e:'Letting the account fall to −£300 for a week until customers pay.',alt:['bank overdraft'],no:['external','loan']},
{id:'factoring',w:'1.3',x:true,t:'Factoring',d:'Selling unpaid customer invoices to another firm to get most of the cash straight away.',e:'Getting £900 today for a £1,000 invoice that is due in two months.',alt:['debt factoring'],no:['external']},
{id:'initiative',w:'1.3',t:'Initiative',d:'Seeing what needs doing and acting on it without being told.',e:'Hazel notices a bread shortage and starts baking bread to sell.',alt:['taking the initiative','taking initiative'],no:['persuasion']},
{id:'persuasion',w:'1.3',t:'Persuasion',d:'Getting other people to agree with you.',e:'Talking a supplier into a lower price for flour.',alt:['persuading'],no:['initiative']}
];

// CONCEPTS: multiple choice. The first option is always the correct one; the page shuffles them.
const CONCEPTS = [
{id:'c01',w:'1.1',q:'How can finding a gap in the market help a business?',o:['It can meet an unmet need with little or no competition','It will never have any costs','It is guaranteed to make a profit','It no longer needs to do market research'],y:'With few or no rivals, customers who want the product come to you. It is still a risk, because the gap may exist for a reason.'},
{id:'c02',w:'1.1',q:'Which is a good reason to open a franchise rather than your own brand?',o:['The brand is already known by customers','You keep all of the profit','You can sell whatever you like','There is no fee to pay'],y:'You trade on a known name and get training and support. In return you pay fees and follow the franchisor’s rules.'},
{id:'c03',w:'1.1',q:'Which of these is most likely to make a business lose sales?',o:['Customer service gets worse','It launches a new range of goods','It increases advertising','It makes returns easier'],y:'Unhappy customers go to competitors. The other three all attract customers.'},
{id:'c04',w:'1.1',q:'Average prices go up and nothing else changes. What is the likely effect?',o:['It loses sales','It gains sales','Sales are certain to stay the same','Its suppliers lose customers'],y:'A higher price usually means fewer customers buy.'},
{id:'c05',w:'1.1',q:'Using the internet for market research is an example of…',o:['Secondary research','Primary research','Market segmentation','Added value'],y:'Somebody else already collected the information. An online survey that you write yourself would be primary.'},
{id:'c06',w:'1.1',q:'People pay more for a takeaway than for the ingredients. What does this show?',o:['Added value','A gap in the market','Secondary research','A franchise'],y:'The convenience and the cooking make the food worth more to the customer than the ingredients.'},
{id:'c07',w:'1.1',q:'Which of these is a way to add value?',o:['Better design, branding or convenience','Paying suppliers more','Selling at the cost of the materials','Removing the packaging and the brand name'],y:'The specification lists convenience, branding, quality, design and unique selling points.'},
{id:'c08',w:'1.1',q:'A butcher sells kosher meat. Which type of segmentation is this?',o:['Religion','Income','Age','Location'],y:'It meets the needs of customers whose religion affects what they eat.'},
{id:'c09',w:'1.1',q:'A gym offers cheaper membership to people over 65. Which type of segmentation is this?',o:['Age','Religion','Location','Gender'],y:'The offer is aimed at an age group.'},
{id:'c10',w:'1.1',q:'You buy board games for £5 each and sell them for £8 each. What is the added value on each game?',o:['£3','£5','£8','£13'],y:'Added value = selling price − cost of materials = £8 − £5 = £3.'},
{id:'c11',w:'1.2',x:true,q:'There is a 20% chance of a fire that destroys £10,000 of stock. Insurance costs £500. What should the business do?',o:['Buy the insurance, because the expected loss is £2,000','Skip the insurance, because the expected loss is £200','Skip the insurance, because 20% is a small chance','Buy the insurance, because the expected loss is £10,000'],y:'Expected loss = 20% × £10,000 = £2,000, which is more than the £500 cost.'},
{id:'c12',w:'1.2',x:true,q:'Advertising costs £2,000 and has a 50% chance of raising revenue by £1,000. What should the business do?',o:['Not advertise, because it expects £500 for £2,000','Advertise, because 50% is a good chance','Advertise, because it expects £1,500','Not advertise, because adverts never work'],y:'Expected gain = 50% × £1,000 = £500. Even if it works, £1,000 is less than £2,000.'},
{id:'c13',w:'1.2',x:true,q:'How do you work out the expected value of a risk?',o:['Probability × amount of money','Probability + amount of money','Amount of money ÷ cost','Cost − probability'],y:'For example, a 5% chance of a £1,000,000 fine is 0.05 × £1,000,000 = £50,000.'},
{id:'c14',w:'1.2',x:true,q:'Which hat stands for emotions?',o:['Red','White','Black','Green'],y:'Red hat: feelings and gut reactions.'},
{id:'c15',w:'1.2',x:true,q:'Which hat stands for facts?',o:['White','Yellow','Blue','Red'],y:'White hat: the facts and data we have or need.'},
{id:'c16',w:'1.2',x:true,q:'Which hat stands for problems?',o:['Black','Blue','Yellow','White'],y:'Black hat: what could go wrong.'},
{id:'c17',w:'1.2',x:true,q:'Which hat stands for thinking about thinking?',o:['Blue','Green','White','Black'],y:'Blue hat: managing how the discussion runs.'},
{id:'c18',w:'1.2',x:true,q:'Which hat stands for creative ideas?',o:['Green','Blue','Red','Yellow'],y:'Green hat: new ideas. Think of green shoots growing.'},
{id:'c19',w:'1.2',x:true,q:'Which hat stands for positives?',o:['Yellow','Red','Green','White'],y:'Yellow hat: benefits. Think of sunshine.'},
{id:'c20',w:'1.2',x:true,q:'Why would somebody pay the fee for a patent?',o:['Nobody else can copy the invention, so it can sell at a higher price','It makes the product cheaper to produce','It pays for the advertising','It protects the business’s logo'],y:'With no copies on sale the product is unique, so the firm can charge more and has a better chance of earning back what it spent on the invention.'},
{id:'c21',w:'1.2',q:'Which is an example of a competitive advantage?',o:['Offering faster delivery than every rival','Having the same prices as every rival','Paying more rent than rivals','Having fewer customers than rivals'],y:'It has to be something you do better than competitors.'},
{id:'c22',w:'1.2',q:'Which question should a new owner ask about staff?',o:['What skills do they need?','What colour is our logo?','How far will customers travel?','How much interest is on the loan?'],y:'Others include: how many staff do we need, and how much will we pay them?'},
{id:'c23',w:'1.3',q:'An ice cream seller sells 15 ice creams at £0.75. What is the revenue?',o:['£11.25','£15.75','£20.00','£10.00'],y:'Revenue = price × quantity = £0.75 × 15 = £11.25.'},
{id:'c24',w:'1.3',q:'Cones cost 5p, ice cream costs 20p and van rent is £10 a day. What is the total cost of selling 15?',o:['£13.75','£10.25','£3.75','£153.75'],y:'Variable: 15 × £0.25 = £3.75. Add the fixed cost of £10 to get £13.75.'},
{id:'c25',w:'1.3',q:'Revenue is £11.25 and total cost is £13.75. What is the result?',o:['A loss of £2.50','A profit of £2.50','A profit of £25.00','A loss of £25.00'],y:'Profit = revenue − total costs = £11.25 − £13.75 = −£2.50.'},
{id:'c26',w:'1.3',q:'Petrol prices rise. What happens to a removal van business?',o:['Variable costs rise, so profit falls unless prices go up','Fixed costs fall, so profit rises','Revenue rises, so profit rises','Nothing, because petrol is a fixed cost'],y:'Petrol is a variable cost: the more jobs, the more petrol. Higher total costs mean less profit.'},
{id:'c27',w:'1.3',q:'Which is a likely consequence of cash flow problems?',o:['The business cannot pay its suppliers or staff','The business pays no tax ever again','Its fixed costs disappear','Its competitors close down'],y:'It might also need an overdraft with interest, or become insolvent and fail.'},
{id:'c28',w:'1.3',q:'Which source of finance is internal?',o:['Retained profit','Overdraft','Loan','Venture capitalist'],y:'Retained profit is already inside the business. The others come from outside.'},
{id:'c29',w:'1.3',q:'Which source of finance is external?',o:['Venture capitalist','Retained profit','Personal savings','Cash from selling the firm’s old van'],y:'A venture capitalist is an outside investor who wants a share of the business.'},
{id:'c30',w:'1.3',q:'A business receives £15,000 and pays out £13,700 in October. What is its net cash flow?',o:['£1,300','−£1,300','£28,700','£13,700'],y:'Net cash flow = inflows − outflows = £15,000 − £13,700 = £1,300.'},
{id:'c31',w:'1.3',q:'The opening balance is −£4,200 and net cash flow is £1,300. What is the closing balance?',o:['−£2,900','−£5,500','£5,500','£2,900'],y:'Closing balance = opening balance + net cash flow = −£4,200 + £1,300 = −£2,900.'},
{id:'c32',w:'1.3',q:'Which is a quality of a successful entrepreneur?',o:['Determination','Avoiding every decision','Waiting to be told what to do','Giving up early'],y:'Others: initiative, taking risks, decision making, planning, persuasion and leadership.'},
{id:'c33',w:'1.3',q:'A business makes a profit but still runs out of cash. How?',o:['Customers have not paid yet, but bills are due now','Profit and cash are the same, so it cannot happen','Its revenue is zero','It has no costs'],y:'A sale counts towards profit when it is made, but the cash may arrive weeks later.'}
];

// SHEETS: every activity on the three worksheets, in worksheet order.
// kinds: write (model answer, self-mark), pick (rows with a list), cloze ([[answer]]), nums (typed numbers), table (cash flow)
const SHEETS = {
'1.1':{name:'Spotting a business opportunity',items:[
{id:'s1a',k:'write',t:'The different aspects of business: a local hairdresser',parts:[
['Supplier: what is supplied to the hairdresser?','Shampoo, hair dye, scissors and hairdryers from a hair products wholesaler.'],
['Markets: which markets does the hairdresser belong to?','The hairdressing market. You could also say the wider hair and beauty market.'],
['Competition: who are the competitors?','Other salons, barbers and mobile hairdressers in the area. People cutting hair at home also compete.'],
['Consumer: who is buying from the business?','Local people who want their hair cut or styled, such as adults, children, students and pensioners.']]},
{id:'s1b',k:'write',t:'Give an example of each of these key terms',parts:[
['A method of primary research','A questionnaire, interview, focus group or observation.'],
['A method of secondary research','Looking at websites, newspapers, market reports or government statistics.'],
['A franchise','McDonald’s, Subway or Domino’s.'],
['A method of adding value','Branding, better quality, better design, convenience or a unique selling point.'],
['A method of competing','Lower prices, better quality, better customer service, a wider product range or a better location.']]},
{id:'s1c',k:'write',t:'Gap in the market',parts:[['What is a gap in the market and how can it help a business?','A gap in the market is a customer need that no existing business is meeting. Filling it helps because there is little or no competition, so the business can win customers more easily and may be able to charge a higher price.']]},
{id:'s1d',k:'write',t:'Three reasons to open a franchise',parts:[
['Reason 1','The brand is already well known, so customers trust it from day one.'],
['Reason 2','The franchisor gives training, support and advertising.'],
['Reason 3','There is less risk of failure, because the business idea has already been proven.']]},
{id:'s1e',k:'pick',t:'Gain sales or lose sales?',opts:['Gain sales','Lose sales'],rows:[['Customer service gets worse','Lose sales'],['Average price of goods increases','Lose sales'],['Launch a new range of goods','Gain sales'],['Customer service gets better','Gain sales'],['It becomes easier to return a good','Gain sales'],['Increased advertising','Gain sales']]},
{id:'s1f',k:'pick',t:'Finish the sentence',opts:['Added value','Target market','Secondary research','Supplier','Customers'],rows:[['Using the internet for market research is an example of…','Secondary research'],['I decide to sell braille vegan recipe books. This means that blind vegans are my…','Target market'],['Customers pay more for takeaway food rather than cooking. This is an example of…','Added value'],['Businesses buy their products from a…','Supplier'],['Businesses sell their products to…','Customers']]},
{id:'s1g',k:'write',t:'Three ways a business can add value',parts:[
['Way 1','Branding: build a trusted name, so people will pay more.'],
['Way 2','Convenience: save the customer time, such as delivery or ready-chopped vegetables.'],
['Way 3','Quality or design: make the product last longer, work better or look better.']]},
{id:'s1h',k:'write',t:'Market segmentation: meeting customers’ needs',intro:'Market segmentation divides a market into smaller segments, so a business can meet customers’ needs more precisely. The worksheet’s example is religion: providing meat which is kosher. Give an example for each of these.',parts:[
['Age','A cinema offering cheaper tickets for children and pensioners.'],
['Income','A supermarket selling both a value range and a luxury range.'],
['Location','A shop near a beach stocking sun cream, buckets and spades.'],
['Lifestyle','A gym opening 24 hours a day for people who work shifts.']]},
{id:'s1i',k:'cloze',t:'Stakhanov’s adventure through spotting a business opportunity',bank:['competition','entrepreneur','brand','product range','franchise','added value','gap in the market'],text:'Stakhanov wanted to be an [[entrepreneur]]. He lives in Lugovaya and noticed that there were a few shops selling board games in his town. Some were dice-based for children and adults, but there were only card-based ones for adults. He realised this was a [[gap in the market]] and decided that he would open his own board game shop. He looked at the [[competition]] and decided he could compete on the basis of [[product range]], as he would stock games that other shops didn’t have. He was able to buy the games for £5 each and sell them for £8 each. This meant he had achieved £3 of [[added value]]. As he did more research he realised that opening a shop was very complicated. Then he found an advert for a [[franchise]] and realised this could be easier and allow him to use an already existing [[brand]].'}
]},
'1.2':{name:'Showing enterprise',items:[
{id:'s2a',k:'write',x:true,t:'Risk: what should the business do?',intro:'Multiply the probability by the amount of money, then compare the answer with the cost.',parts:[
['A 20% chance a fire will occur, destroying £10,000 worth of damage. Insurance costs £500.','Buy the insurance. The expected loss is 20% × £10,000 = £2,000, which is more than £500.'],
['A 50% chance a new advertising campaign will raise sales revenue by £1,000. Advertising costs £2,000.','Do not advertise. The expected gain is 50% × £1,000 = £500, which is less than £2,000.'],
['A 5% chance the government will fine the business £1,000,000 for illegal dumping of waste. Proper disposal costs £100.','Dispose of the waste properly. The expected fine is 5% × £1,000,000 = £50,000, far more than £100. Dumping is also illegal and would damage the firm’s reputation.'],
['A 10% chance that a new business idea will make £10,000 in the first year. To start it, an entrepreneur must quit their job, which will pay £1,000 this year.','On money alone it is even: 10% × £10,000 = £1,000, the same as the job. It depends on the person. A cautious person keeps the job. Someone who enjoys risk or wants independence may start the business.']]},
{id:'s2b',k:'write',t:'Key terms: explain each one and give an example',note:'Thinking hats, patents, copyright and trademarks are on the worksheet but are not named in the current exam specification.',parts:[
['Goods','Physical products you can touch, such as bread or a phone.'],
['Services','Things done for a customer that you cannot touch, such as a haircut or a guided tour.'],
['Thinking hats','A method of looking at a decision from six points of view, each shown by a coloured hat. For example, the black hat looks for problems.'],
['A legal protection for an invention','A patent. For example, Dyson’s bagless vacuum cleaner technology.'],
['A legal protection for a piece of music','Copyright. For example, a song by Adele.'],
['A legal protection for the logo of a business','A trademark. For example, the Nike swoosh.']]},
{id:'s2c',k:'write',x:true,t:'Blue skies thinking',parts:[['What is blue skies thinking and how can it help a business?','Blue skies thinking means coming up with as many creative ideas as possible, without limits or criticism. It can help a business find an original product or a new way of working, which can give it a competitive advantage.']]},
{id:'s2d',k:'write',t:'Three skills that entrepreneurs should have',parts:[
['Skill 1','Decision making: choosing between options, often without all the facts.'],
['Skill 2','Communication or persuasion: winning over customers, suppliers and banks.'],
['Skill 3','Planning and organisation: making sure money, staff and stock are ready on time.']]},
{id:'s2e',k:'pick',x:true,t:'Match each hat to its type of thinking',opts:['Emotions','Problems','Creative','Thinking about thinking','Positives','Facts'],rows:[['Red','Emotions'],['White','Facts'],['Black','Problems'],['Blue','Thinking about thinking'],['Green','Creative'],['Yellow','Positives']]},
{id:'s2f',k:'write',x:true,t:'Why would somebody pay the fee for a patent on a new invention?',parts:[
['A patent is…','legal protection for a new invention.'],
['This means that nobody else…','can copy, make or sell the invention without permission.'],
['This gives the product a…','unique selling point, which is a competitive advantage.'],
['This means the firm can sell…','the product at a higher price, because there is no direct copy to buy instead.'],
['As a consequence of this…','it can earn more revenue and profit, and cover the cost of inventing the product and the patent fee.']]},
{id:'s2g',k:'write',t:'Three questions a new owner should ask about their staff',parts:[
['Question 1','How many staff do I need, and when?'],
['Question 2','What skills and experience should they have, and will they need training?'],
['Question 3','How much will I have to pay them?']]},
{id:'s2h',k:'write',t:'Competitive advantage',intro:'The worksheet’s example is having longer opening hours than competitors in the area. Give a different one and explain why it is useful.',parts:[
['A competitive advantage is…','something a business does better than its rivals, which makes customers choose it.'],
['One example of a competitive advantage is…','free next-day delivery when rivals charge for it. Lower prices, better quality or a stronger brand also work.'],
['This allows a firm to…','attract customers from its competitors, so its sales, revenue and market share increase.']]},
{id:'s2i',k:'cloze',t:'Blackberry’s adventure through asking questions',bank:['How','Why','Questions','Opportunity','Planning','Not','What','Mind','Map'],text:'Blackberry lives in Abingdon and noticed that there was a shortage of guided tours of the historic town. He spotted an [[Opportunity]] and is thinking of starting a business running historic tours of the town of Abingdon. The first thing he wants to know is if there will be sufficient customers to make the business worthwhile. He decides to ask the following [[Questions]]:\n\n[[How]] far are people willing to drive to access a guided tour?\n\n[[What]] is the income of people who live close to Abingdon?\n\n[[Why]] [[Not]] create a survey to establish what customers want from a guided tour?\n\nWhen he had asked all of his questions he decided to make connections between the different ideas and build a [[Mind]] [[Map]]. All this contributed to his effective [[Planning]].'}
]},
'1.3':{name:'Putting a business idea into practice',items:[
{id:'s3a',k:'nums',t:'Ice cream seller: calculations',intro:'Type the amount in pounds. Use a minus sign for a loss or a negative cash flow.',rows:[
['Selling 15 ice creams in one day at £0.75 each. What is the revenue?',11.25,'Revenue = price × quantity = £0.75 × 15 = £11.25'],
['Each cone costs 5p and the ice cream in it costs 20p. Rent on the van is £10 for the day. What is the total cost?',13.75,'Variable costs = 15 × £0.25 = £3.75. Add £10 rent = £13.75'],
['Numbers as above. What is the profit?',-2.5,'£11.25 − £13.75 = −£2.50, so it is a loss of £2.50'],
['The seller also puts in £100 of their own money and is approved a loan of £15 from the bank. What is the net cash flow?',112.5,'Inflows: £11.25 + £100 + £15 = £126.25. Outflows: £13.75. Net cash flow = £112.50']]},
{id:'s3b',k:'write',t:'Key terms: explain each one and give an example',parts:[
['Financial objectives','Targets about money, such as survival, profit or increasing sales.'],
['Non-financial objectives','Targets that are not about money, such as helping others, personal satisfaction or independence.'],
['Fixed costs','Costs that stay the same however much is sold, such as rent or insurance.'],
['Variable costs','Costs that change with the amount sold, such as ingredients or packaging.'],
['Cash inflow','Money coming into the business, such as cash from sales or a loan.'],
['Cash outflow','Money leaving the business, such as wages, rent or payments to suppliers.']]},
{id:'s3c',k:'write',t:'The seven qualities of an entrepreneur',intro:'Lists differ slightly between textbooks. If your teacher gave you a list, learn that one.',parts:[['List all seven','1. Determination\n2. Initiative\n3. Taking calculated risks\n4. Decision making\n5. Planning\n6. Persuasion\n7. Leadership']]},
{id:'s3d',k:'write',t:'Three possible consequences of cash flow problems',parts:[
['Consequence 1','It cannot pay suppliers, so they stop delivering stock.'],
['Consequence 2','It cannot pay staff on time, so they become unhappy or leave.'],
['Consequence 3','It has to borrow and pay interest or, at worst, becomes insolvent and closes.']]},
{id:'s3e',k:'pick',t:'Internal or external source of finance?',opts:['Internal','External'],rows:[['Personal savings','Internal'],['Venture capitalist','External'],['Loan','External'],['Retained profit','Internal'],['Overdraft','External'],['Factoring','External']],note:'Factoring is on the worksheet but is not named in the current exam specification.'},
{id:'s3f',k:'write',t:'The price of petrol goes up: impact on a removal van business',parts:[
['Petrol is an example of…','a variable cost, because the more jobs the van does, the more petrol it uses.'],
['The impact on total costs of this is…','that they rise, because total costs = fixed costs + variable costs.'],
['As a result of this profits will…','fall, if prices and sales stay the same.'],
['As a consequence of this…','the entrepreneur may have to raise prices, which could lose customers, or cut other costs to survive.']]},
{id:'s3g',k:'table',t:'Cash flow table: work out the missing figures',intro:'Fill in the empty boxes. Net cash flow = receipts − payments. Closing balance = opening balance + net cash flow.',note:'Two printed figures on the paper worksheet do not add up, so they are corrected here. November’s net cash flow should be −5,700 (printed as 5,700) and December’s closing balance should be −1,300 (printed as −4,500).',
head:['(£)','Sept','Oct','Nov','Dec'],rows:[
['Total receipts',14000,15000,8500,19500],['Machinery/equipment',9000,0,0,0],['Wages',5000,5000,10000,10000],['Heating & lighting',0,1000,0,0],['Other costs',2200,2200,2200,2200],['Materials',2000,2000,2000,0],['Insurance',0,3500,0,0],
['Total payments',18200,[13700],14200,12200],['Net cash flow',[-4200],1300,-5700,[7300]],['Opening balance',0,-4200,-2900,[-8600]],['Closing balance',-4200,-2900,[-8600],-1300]]},
{id:'s3h',k:'cloze',t:'Hazel’s adventure through putting a business idea into practice',bank:['Fixed','Helping others','Net','Loss','Non-financial','Financial','Initiative','Personal savings','Persuasion','Finance','Revenue','Variable','Total','Loan'],text:'Hazel lives in Sandleford Warren and noticed there was a shortage of bread. His friends would often complain how there was never enough to eat. Hazel decided to take the [[Initiative]] and start up a business making and selling bread. He had two objectives:\n\n1. Survival (a [[Financial]] objective)\n\n2. [[Helping others]] (a [[Non-financial]] objective)\n\nStarting up the business was expensive and Hazel needed [[Finance]] to make this happen. He took out a [[Loan]] of £100 from the local bank as well as putting in some [[Personal savings]] of £50. He bought a bread oven for £100 (an example of a [[Fixed]] cost) and flour for the bread at £0.50 per loaf (an example of a [[Variable]] cost). In his first week he made 100 loaves of bread, meaning his [[Total]] costs were £150. He sold all the loaves he made at £1.25, which means his [[Revenue]] was £125. This left him with a [[Loss]] of £25. His [[Net]] cash flow in the first week was £125.\n\nAfter a while he used his power of [[Persuasion]] to negotiate a lower price for the flour he was using, in exchange for a guarantee that he would buy flour reliably for the foreseeable future.'}
]}
};
