
require("dotenv").config();
const mongoose = require("mongoose");
const Exam = require("./models/Exam");

const makeQuestions = (rows) =>
  rows.map(([question, a, b, c, d, answer]) => ({
    question,
    options: [a, b, c, d],
    correctAnswer: [a, b, c, d][answer]
  }));

const questionSets = [
  {
    examId: 1,
    questions: makeQuestions([
      ["What is the capital of India?", "Mumbai", "New Delhi", "Kolkata", "Chennai", 1],
      ["Who is the Father of the Indian Constitution?", "Gandhi", "Dr. B. R. Ambedkar", "Nehru", "Patel", 1],
      ["When did India become independent?", "1945", "1946", "1947", "1950", 2],
      ["What is the national animal of India?", "Lion", "Tiger", "Elephant", "Deer", 1],
      ["What is the national bird of India?", "Parrot", "Peacock", "Eagle", "Crow", 1],
      ["Largest Indian state by area?", "Odisha", "Rajasthan", "Bihar", "Punjab", 1],
      ["First Prime Minister of India?", "Gandhi", "Nehru", "Patel", "Bose", 1],
      ["Currency of India?", "Dollar", "Rupee", "Euro", "Pound", 1],
      ["National flower of India?", "Rose", "Lotus", "Lily", "Sunflower", 1],
      ["Which planet is called Red Planet?", "Earth", "Mars", "Venus", "Jupiter", 1],
      ["How many states are in India?", "27", "28", "29", "30", 1],
      ["Largest ocean in the world?", "Indian", "Atlantic", "Pacific", "Arctic", 2],
      ["Who wrote India's national anthem?", "Bankim Chandra", "Rabindranath Tagore", "Nehru", "Premchand", 1],
      ["When is Republic Day?", "15 August", "26 January", "2 October", "14 November", 1],
      ["Which gas do plants absorb?", "Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen", 2],
      ["Which is a major river of India?", "Ganga", "Nile", "Amazon", "Thames", 0],
      ["First President of India?", "Rajendra Prasad", "Radhakrishnan", "Zakir Hussain", "Kalam", 0],
      ["Smallest continent?", "Asia", "Europe", "Australia", "Africa", 2],
      ["How many colours are in the Indian flag?", "Two", "Three", "Four", "Five", 1],
      ["Fundamental Rights are in which part?", "Part I", "Part II", "Part III", "Part IV", 2]
    ])
  },
  {
    examId: 2,
    questions: makeQuestions([
      ["What is 15 + 25?", "30", "35", "40", "45", 2],
      ["Square of 8?", "16", "32", "64", "72", 2],
      ["Which force pulls objects towards Earth?", "Friction", "Gravity", "Magnetism", "Electricity", 1],
      ["Capital of India?", "Mumbai", "New Delhi", "Pune", "Kolkata", 1],
      ["Planet nearest to the Sun?", "Venus", "Mercury", "Earth", "Mars", 1],
      ["How many sides does a triangle have?", "2", "3", "4", "5", 1],
      ["Supreme Commander of Indian Armed Forces?", "Prime Minister", "President", "Defence Minister", "Chief Justice", 1],
      ["SI unit of force?", "Watt", "Newton", "Joule", "Volt", 1],
      ["Gas essential for breathing?", "Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen", 1],
      ["100 divided by 4?", "20", "25", "30", "40", 1],
      ["Largest planet?", "Earth", "Mars", "Jupiter", "Venus", 2],
      ["Days in a leap year?", "364", "365", "366", "367", 2],
      ["Which organ pumps blood?", "Lungs", "Heart", "Kidney", "Brain", 1],
      ["National animal of India?", "Lion", "Tiger", "Elephant", "Deer", 1],
      ["Direction of sunrise?", "West", "North", "East", "South", 2],
      ["12 × 5?", "50", "55", "60", "65", 2],
      ["Which metal is liquid at room temperature?", "Iron", "Mercury", "Copper", "Gold", 1],
      ["Hours in a day?", "12", "18", "24", "36", 2],
      ["National flower of India?", "Rose", "Lotus", "Lily", "Jasmine", 1],
      ["Full form of NDA?", "National Defence Academy", "National Digital Authority", "New Defence Agency", "National Development Academy", 0]
    ])
  },
  {
    examId: 3,
    questions: makeQuestions([
      ["Plural of Child?", "Childs", "Children", "Childes", "Childrens", 1],
      ["Capital of India?", "Mumbai", "New Delhi", "Chennai", "Jaipur", 1],
      ["20% of 100?", "10", "15", "20", "25", 2],
      ["First President of India?", "Rajendra Prasad", "Nehru", "Patel", "Gandhi", 0],
      ["Red Planet?", "Mars", "Venus", "Saturn", "Earth", 0],
      ["Opposite of Brave?", "Strong", "Cowardly", "Happy", "Kind", 1],
      ["Sides of a square?", "3", "4", "5", "6", 1],
      ["Gas humans breathe in?", "Oxygen", "Carbon dioxide", "Helium", "Hydrogen", 0],
      ["Independence Day in India?", "26 January", "15 August", "2 October", "14 November", 1],
      ["9 × 7?", "56", "63", "72", "81", 1],
      ["Largest ocean?", "Pacific", "Indian", "Arctic", "Atlantic", 0],
      ["Who wrote the national anthem?", "Tagore", "Gandhi", "Nehru", "Premchand", 0],
      ["Correct spelling?", "Goverment", "Government", "Govarnment", "Governmant", 1],
      ["Chemical formula of water?", "CO2", "H2O", "O2", "NaCl", 1],
      ["Smallest prime number?", "0", "1", "2", "3", 2],
      ["Currency of India?", "Dollar", "Rupee", "Euro", "Yen", 1],
      ["Organ used for breathing?", "Heart", "Lungs", "Stomach", "Kidney", 1],
      ["Days in a week?", "5", "6", "7", "8", 2],
      ["Who is called Netaji?", "Subhas Chandra Bose", "Bhagat Singh", "Nehru", "Tilak", 0],
      ["Full form of CDS?", "Combined Defence Services", "Central Digital System", "Civil Defence School", "Combined Data Service", 0]
    ])
  },
  {
    examId: 4,
    questions: makeQuestions([
      ["25 + 35?", "50", "55", "60", "65", 2],
      ["Next number: 2, 4, 6, 8, ?", "9", "10", "11", "12", 1],
      ["Capital of Odisha?", "Cuttack", "Puri", "Bhubaneswar", "Berhampur", 2],
      ["10% of 200?", "10", "20", "30", "40", 1],
      ["Synonym of Happy?", "Sad", "Joyful", "Angry", "Weak", 1],
      ["Largest planet?", "Earth", "Jupiter", "Mars", "Mercury", 1],
      ["Months in a year?", "10", "11", "12", "13", 2],
      ["Iron Man of India?", "Nehru", "Sardar Patel", "Gandhi", "Bose", 1],
      ["12 × 12?", "124", "144", "154", "164", 1],
      ["Which gas do plants release?", "Oxygen", "Nitrogen", "Hydrogen", "Helium", 0],
      ["Opposite of Ancient?", "Old", "Modern", "Historic", "Past", 1],
      ["Sides of a pentagon?", "4", "5", "6", "7", 1],
      ["National animal of India?", "Tiger", "Lion", "Elephant", "Horse", 0],
      ["1000 metres equal to?", "1 kilometre", "10 kilometres", "100 kilometres", "1 centimetre", 0],
      ["Gandhi Jayanti?", "15 August", "2 October", "26 January", "1 May", 1],
      ["Largest continent?", "Africa", "Asia", "Europe", "Australia", 1],
      ["Square root of 81?", "7", "8", "9", "10", 2],
      ["Brain of a computer?", "Monitor", "CPU", "Keyboard", "Mouse", 1],
      ["Plural of Book?", "Bookes", "Books", "Bookies", "Book's", 1],
      ["Full form of CGL?", "Combined Graduate Level", "Central General List", "Common Government Level", "Combined Group List", 0]
    ])
  },
  {
    examId: 5,
    questions: makeQuestions([
      ["50 + 25?", "65", "70", "75", "80", 2],
      ["100 - 45?", "45", "50", "55", "60", 2],
      ["Days in a week?", "5", "6", "7", "8", 2],
      ["Capital of India?", "Mumbai", "New Delhi", "Kolkata", "Chennai", 1],
      ["National bird of India?", "Parrot", "Peacock", "Eagle", "Crow", 1],
      ["8 × 7?", "54", "56", "58", "60", 1],
      ["Red Planet?", "Mars", "Venus", "Earth", "Jupiter", 0],
      ["Who wrote national anthem?", "Tagore", "Gandhi", "Nehru", "Bose", 0],
      ["Opposite of Hot?", "Warm", "Cold", "Dry", "Bright", 1],
      ["Letters in English alphabet?", "24", "25", "26", "27", 2],
      ["King of the jungle?", "Tiger", "Lion", "Elephant", "Deer", 1],
      ["5 squared?", "10", "15", "20", "25", 3],
      ["Gas needed for breathing?", "Oxygen", "Hydrogen", "Carbon dioxide", "Helium", 0],
      ["Republic Day?", "15 August", "26 January", "2 October", "1 May", 1],
      ["Largest ocean?", "Indian", "Pacific", "Arctic", "Atlantic", 1],
      ["Hours in a day?", "12", "18", "24", "36", 2],
      ["Currency of India?", "Dollar", "Rupee", "Euro", "Pound", 1],
      ["Smallest prime number?", "0", "1", "2", "4", 2],
      ["9 + 11?", "18", "19", "20", "21", 2],
      ["Full form of CHSL?", "Combined Higher Secondary Level", "Central Higher School List", "Common Higher Service Level", "Combined High Staff List", 0]
    ])
  },
  {
    examId: 6,
    questions: makeQuestions([
      ["15 + 15?", "20", "25", "30", "35", 2],
      ["60 divided by 5?", "10", "12", "15", "20", 1],
      ["Capital of Odisha?", "Puri", "Cuttack", "Bhubaneswar", "Berhampur", 2],
      ["Colours in a rainbow?", "5", "6", "7", "8", 2],
      ["7 × 6?", "36", "40", "42", "48", 2],
      ["Which organ pumps blood?", "Lungs", "Heart", "Brain", "Kidney", 1],
      ["First Prime Minister of India?", "Nehru", "Gandhi", "Patel", "Bose", 0],
      ["Largest continent?", "Africa", "Asia", "Europe", "Australia", 1],
      ["Opposite of Day?", "Morning", "Night", "Evening", "Noon", 1],
      ["Months with 31 days?", "5", "6", "7", "8", 2],
      ["National flower of India?", "Rose", "Lotus", "Lily", "Sunflower", 1],
      ["100 divided by 10?", "5", "10", "15", "20", 1],
      ["Planet we live on?", "Mars", "Earth", "Venus", "Jupiter", 1],
      ["Full form of CPU?", "Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing Unit", 0],
      ["Festival of lights?", "Holi", "Diwali", "Eid", "Christmas", 1],
      ["Sides of a hexagon?", "4", "5", "6", "7", 2],
      ["Gas absorbed by plants?", "Oxygen", "Carbon dioxide", "Helium", "Hydrogen", 1],
      ["12 + 18?", "20", "25", "30", "35", 2],
      ["Which animal gives milk?", "Cow", "Tiger", "Lion", "Fox", 0],
      ["Full form of MTS?", "Multi Tasking Staff", "Modern Technical Service", "Main Training System", "Multiple Test Staff", 0]
    ])
  },
  {
    examId: 7,
    questions: makeQuestions([
      ["20 + 30?", "40", "45", "50", "55", 2],
      ["9 × 5?", "40", "45", "50", "55", 1],
      ["Capital of India?", "New Delhi", "Mumbai", "Kolkata", "Chennai", 0],
      ["Who is Netaji?", "Bhagat Singh", "Subhas Chandra Bose", "Nehru", "Patel", 1],
      ["Organ used for seeing?", "Ear", "Eye", "Nose", "Tongue", 1],
      ["Days in leap year?", "365", "366", "364", "360", 1],
      ["Square of 5?", "10", "15", "20", "25", 3],
      ["National animal of India?", "Lion", "Tiger", "Elephant", "Horse", 1],
      ["Nearest planet to the Sun?", "Earth", "Mars", "Mercury", "Jupiter", 2],
      ["1 kilometre equals?", "100 metres", "500 metres", "1000 metres", "10 metres", 2],
      ["Gas humans need?", "Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen", 0],
      ["First President of India?", "Rajendra Prasad", "Nehru", "Patel", "Kalam", 0],
      ["Largest ocean?", "Pacific", "Indian", "Atlantic", "Arctic", 0],
      ["Opposite of Strong?", "Powerful", "Weak", "Brave", "Healthy", 1],
      ["States in India?", "27", "28", "29", "30", 1],
      ["80 divided by 8?", "8", "9", "10", "12", 2],
      ["Instrument used to measure temperature?", "Barometer", "Thermometer", "Compass", "Clock", 1],
      ["Independence Day?", "15 August", "26 January", "2 October", "14 November", 0],
      ["Force pulling objects towards Earth?", "Gravity", "Friction", "Sound", "Light", 0],
      ["Full form of GD?", "General Duty", "Government Department", "General Division", "Group Defence", 0]
    ])
  },
  {
    examId: 8,
    questions: makeQuestions([
      ["Full form of RRB?", "Railway Recruitment Board", "Regional Railway Bank", "Railway Route Board", "Road Railway Bureau", 0],
      ["25 × 4?", "80", "90", "100", "110", 2],
      ["Capital of India?", "New Delhi", "Mumbai", "Jaipur", "Patna", 0],
      ["Currency of India?", "Dollar", "Rupee", "Euro", "Yen", 1],
      ["Fastest mode of transport?", "Bullock cart", "Train", "Aeroplane", "Bicycle", 2],
      ["144 divided by 12?", "10", "11", "12", "13", 2],
      ["Who invented the telephone?", "Newton", "Alexander Graham Bell", "Edison", "Einstein", 1],
      ["Largest Indian state by area?", "Rajasthan", "Goa", "Sikkim", "Kerala", 0],
      ["Full form of CPU?", "Central Processing Unit", "Computer Power Unit", "Central Program Unit", "Control Processing Unit", 0],
      ["Wheels in a standard train coach?", "4", "6", "8", "10", 2],
      ["Which is a major river of South India?", "Godavari", "Yamuna", "Narmada", "Thames", 0],
      ["30% of 100?", "10", "20", "30", "40", 2],
      ["Republic Day?", "15 August", "26 January", "2 October", "1 January", 1],
      ["Red Planet?", "Mars", "Venus", "Earth", "Saturn", 0],
      ["Hours in a day?", "12", "18", "24", "36", 2],
      ["National animal of India?", "Tiger", "Lion", "Elephant", "Deer", 0],
      ["Opposite of Arrival?", "Coming", "Departure", "Entry", "Welcome", 1],
      ["Indian Railways comes under which ministry?", "Ministry of Railways", "Education", "Health", "Finance", 0],
      ["11 × 11?", "111", "121", "131", "141", 1],
      ["Full form of NTPC?", "Non Technical Popular Categories", "National Train Passenger Company", "New Transport Public Council", "National Technical Post Centre", 0]
    ])
  },
  {
    examId: 9,
    questions: makeQuestions([
      ["10 + 20?", "20", "25", "30", "35", 2],
      ["Capital of Odisha?", "Cuttack", "Bhubaneswar", "Puri", "Sambalpur", 1],
      ["Full form of RRB?", "Railway Recruitment Board", "Regional Railway Board", "Road Railway Bureau", "Railway Research Bank", 0],
      ["Gas essential for breathing?", "Oxygen", "Hydrogen", "Helium", "Carbon dioxide", 0],
      ["8 × 8?", "56", "64", "72", "80", 1],
      ["Metal used in electric wires?", "Wood", "Copper", "Plastic", "Rubber", 1],
      ["Organ controlling the human body?", "Heart", "Brain", "Lungs", "Kidney", 1],
      ["Sides of a triangle?", "2", "3", "4", "5", 1],
      ["Largest planet?", "Mars", "Jupiter", "Earth", "Venus", 1],
      ["Full form of LED?", "Light Emitting Diode", "Low Energy Device", "Light Electric Display", "Long Emitting Device", 0],
      ["Direction of sunrise?", "East", "West", "North", "South", 0],
      ["1000 grams equal to?", "1 kilogram", "10 kilograms", "100 kilograms", "1 milligram", 0],
      ["National bird of India?", "Peacock", "Parrot", "Eagle", "Crow", 0],
      ["Boiling point of water at sea level?", "50°C", "75°C", "100°C", "150°C", 2],
      ["Which plant part absorbs water?", "Flower", "Root", "Fruit", "Leaf", 1],
      ["Days in a week?", "5", "6", "7", "8", 2],
      ["Main railway transport system in India?", "Indian Railways", "Air India", "BSNL", "ISRO", 0],
      ["45 divided by 5?", "7", "8", "9", "10", 2],
      ["Vitamin from sunlight?", "Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D", 3],
      ["Group D is a recruitment category in which organisation?", "Railways", "Banks", "Police", "Schools", 0]
    ])
  },
  {
    examId: 10,
    questions: makeQuestions([
      ["Full form of ALP?", "Assistant Loco Pilot", "Advanced Line Pilot", "Air Lift Pilot", "Assistant Labour Post", 0],
      ["Energy used by an electric fan?", "Solar", "Electrical", "Chemical", "Wind", 1],
      ["12 × 5?", "50", "55", "60", "65", 2],
      ["Good conductor of electricity?", "Wood", "Copper", "Plastic", "Rubber", 1],
      ["Unit of electric current?", "Volt", "Ampere", "Watt", "Ohm", 1],
      ["Device measuring temperature?", "Thermometer", "Barometer", "Ammeter", "Speedometer", 0],
      ["Capital of India?", "New Delhi", "Mumbai", "Chennai", "Kolkata", 0],
      ["Fuel used in diesel engines?", "Petrol", "Diesel", "Kerosene", "LPG", 1],
      ["Which part of a train provides movement?", "Engine", "Window", "Seat", "Door", 0],
      ["100 divided by 4?", "20", "25", "30", "40", 1],
      ["Full form of AC?", "Alternating Current", "Active Control", "Automatic Circuit", "Air Control", 0],
      ["Device converting electrical energy into mechanical energy?", "Motor", "Battery", "Switch", "Fuse", 0],
      ["Unit of power?", "Newton", "Watt", "Joule", "Metre", 1],
      ["Gas humans breathe in?", "Oxygen", "Carbon dioxide", "Hydrogen", "Helium", 0],
      ["Opposite of Increase?", "Grow", "Decrease", "Rise", "Expand", 1],
      ["Wheels on a normal bicycle?", "1", "2", "3", "4", 1],
      ["Tool used to tighten a nut?", "Hammer", "Spanner", "Saw", "Brush", 1],
      ["Planet we live on?", "Mars", "Earth", "Jupiter", "Venus", 1],
      ["Full form of DC?", "Direct Current", "Double Circuit", "Digital Control", "Dynamic Current", 0],
      ["Device protecting a circuit from excess current?", "Fuse", "Bulb", "Fan", "Motor", 0]
    ])
  }

  ,
  {
    examId: 11,
    questions: makeQuestions([
      ["Full form of ATM?", "Automated Teller Machine", "Automatic Transfer Money", "Any Time Money", "Account Transfer Machine", 0],
      ["Full form of RBI?", "Reserve Bank of India", "Regional Bank of India", "Rural Banking Institute", "Reserve Business Institution", 0],
      ["20% of 500?", "50", "75", "100", "125", 2],
      ["Which institution issues currency notes in India?", "RBI", "SBI", "SEBI", "LIC", 0],
      ["Full form of PIN?", "Personal Identification Number", "Private Internet Network", "Public Identity Name", "Personal Internet Number", 0],
      ["Which is a public sector bank?", "SBI", "Google", "Amazon", "Infosys", 0],
      ["15 × 4?", "45", "50", "60", "65", 2],
      ["Full form of NEFT?", "National Electronic Funds Transfer", "New Electronic Finance Tool", "National Easy Fund Tax", "Network Electronic Finance Transfer", 0],
      ["Which machine is used to deposit cash?", "Cash Deposit Machine", "Printer", "Scanner", "Keyboard", 0],
      ["Full form of KYC?", "Know Your Customer", "Keep Your Cash", "Know Your Company", "Keep Your Customer", 0],
      ["Which account is used for regular savings?", "Savings account", "Fixed deposit only", "Loan account", "Demat account", 0],
      ["1000 divided by 10?", "10", "50", "100", "200", 2],
      ["Full form of IFSC?", "Indian Financial System Code", "International Finance Service Code", "Indian Fund Security Code", "Internal Finance System Code", 0],
      ["Which is a digital payment method?", "UPI", "Postcard", "Notebook", "Cash only", 0],
      ["Full form of EMI?", "Equated Monthly Instalment", "Easy Money Income", "Electronic Money Index", "Equal Monthly Interest", 0],
      ["Keyboard shortcut for copy?", "Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + Z", 0],
      ["Full form of PDF?", "Portable Document Format", "Personal Data File", "Public Document Form", "Printed Data Format", 0],
      ["25% of 200?", "25", "40", "50", "75", 2],
      ["Which bank is India's central bank?", "RBI", "SBI", "PNB", "BOB", 0],
      ["Full form of PO in IBPS PO?", "Probationary Officer", "Public Office", "Personal Operator", "Payment Officer", 0]
    ])
  },
  {
    examId: 12,
    questions: makeQuestions([
      ["Full form of SBI?", "State Bank of India", "Standard Bank of India", "Service Bank Institute", "State Business Institution", 0],
      ["Full form of UPI?", "Unified Payments Interface", "Universal Payment India", "United Personal Internet", "Unique Payment Institution", 0],
      ["50% of 300?", "100", "125", "150", "175", 2],
      ["Which bank controls monetary policy in India?", "RBI", "SBI", "PNB", "Canara Bank", 0],
      ["Full form of SMS?", "Short Message Service", "Simple Mail System", "Secure Message Software", "Short Mail Service", 0],
      ["Keyboard shortcut for paste?", "Ctrl + A", "Ctrl + C", "Ctrl + V", "Ctrl + X", 2],
      ["9 × 9?", "72", "81", "90", "99", 1],
      ["Full form of ATM?", "Automated Teller Machine", "Automatic Transfer Money", "Any Time Machine", "Account Teller Method", 0],
      ["What is a password?", "A secret combination", "Public address", "Bank name", "City name", 0],
      ["Full form of URL?", "Uniform Resource Locator", "Universal Record Link", "User Reference List", "Uniform Reading Location", 0],
      ["Which account is used for regular savings?", "Savings account", "Loan account", "Current bill", "Credit card", 0],
      ["120 divided by 6?", "10", "15", "20", "25", 2],
      ["Which is a digital payment system in India?", "UPI", "VGA", "CPU", "HTML", 0],
      ["Full form of KYC?", "Know Your Customer", "Keep Your Cash", "Know Your Code", "Keep Your Card", 0],
      ["Which of these is a bank?", "Punjab National Bank", "ISRO", "DRDO", "WHO", 0],
      ["30 + 45?", "65", "70", "75", "80", 2],
      ["Which device prints documents?", "Monitor", "Printer", "Mouse", "Speaker", 1],
      ["Full form of OTP?", "One Time Password", "Online Transfer Process", "Only Text Password", "One Transfer Pin", 0],
      ["Full form of IFSC?", "Indian Financial System Code", "Indian Finance Service Card", "International Fund Security Code", "Internal Financial Service Code", 0],
      ["What does a bank clerk mainly do?", "Bank clerical work", "Own the bank", "Only use ATMs", "Print currency", 0]
    ])
  },
  {
    examId: 13,
    questions: makeQuestions([
      ["Full form of SBI?", "State Bank of India", "Standard Bank Institute", "State Business India", "Service Bank of India", 0],
      ["Full form of RBI?", "Reserve Bank of India", "Regional Bank of India", "Rural Banking Institute", "Reserve Business Institution", 0],
      ["10% of 1000?", "10", "50", "100", "200", 2],
      ["Full form of ATM?", "Automated Teller Machine", "Automatic Transfer Money", "Account Transfer Method", "Any Time Money", 0],
      ["Which is India's central bank?", "RBI", "SBI", "PNB", "BOB", 0],
      ["Full form of UPI?", "Unified Payments Interface", "Universal Payment India", "United Personal Internet", "Unique Payment Institution", 0],
      ["15 × 6?", "80", "85", "90", "95", 2],
      ["Which document is commonly used as identity proof?", "Aadhaar card", "Shopping list", "Notebook", "Calendar", 0],
      ["Full form of IFSC?", "Indian Financial System Code", "International Fund Service Code", "Indian Finance Security Card", "Internal Financial System Code", 0],
      ["What is a fixed deposit?", "Money deposited for a fixed period", "Daily shopping payment", "ATM withdrawal", "Electricity bill", 0],
      ["Full form of OTP?", "One Time Password", "Online Transfer Process", "Only Text Password", "One Transfer Pin", 0],
      ["144 divided by 12?", "10", "11", "12", "13", 2],
      ["Full form of EMI?", "Equated Monthly Instalment", "Easy Money Income", "Electronic Money Index", "Equal Monthly Interest", 0],
      ["Keyboard shortcut to save a document?", "Ctrl + S", "Ctrl + C", "Ctrl + V", "Ctrl + P", 0],
      ["Full form of PDF?", "Portable Document Format", "Personal Data File", "Public Document Form", "Printed Data Format", 0],
      ["25% of 400?", "50", "75", "100", "125", 2],
      ["Which body regulates securities markets in India?", "SEBI", "RBI", "SBI", "LIC", 0],
      ["What is a loan?", "Money borrowed", "Money donated", "A gift", "A salary", 0],
      ["Opposite of Profit?", "Gain", "Loss", "Income", "Bonus", 1],
      ["Full form of PO in SBI PO?", "Probationary Officer", "Public Operator", "Payment Office", "Personal Owner", 0]
    ])
  },
  {
    examId: 14,
    questions: makeQuestions([
      ["Full form of SBI?", "State Bank of India", "Standard Bank of India", "State Business Institute", "Service Bank India", 0],
      ["20% of 250?", "25", "40", "50", "60", 2],
      ["Which is India's central bank?", "RBI", "SBI", "PNB", "BOB", 0],
      ["Full form of ATM?", "Automated Teller Machine", "Automatic Transfer Money", "Account Transfer Machine", "Any Time Money", 0],
      ["Capital of India?", "New Delhi", "Mumbai", "Kolkata", "Chennai", 0],
      ["Keyboard shortcut to save?", "Ctrl + S", "Ctrl + C", "Ctrl + V", "Ctrl + X", 0],
      ["7 × 8?", "54", "56", "58", "60", 1],
      ["Full form of UPI?", "Unified Payments Interface", "Universal Payment India", "Unique Personal Internet", "United Payment Institute", 0],
      ["Indian currency?", "Rupee", "Dollar", "Euro", "Yen", 0],
      ["Full form of KYC?", "Know Your Customer", "Keep Your Cash", "Know Your Code", "Keep Your Card", 0],
      ["100 divided by 5?", "10", "15", "20", "25", 2],
      ["Which device is used to type text?", "Keyboard", "Monitor", "Speaker", "Printer", 0],
      ["Full form of OTP?", "One Time Password", "Online Transfer Process", "Only Text Password", "One Transfer Pin", 0],
      ["Which institution issues currency in India?", "RBI", "SBI", "SEBI", "LIC", 0],
      ["Full form of CPU?", "Central Processing Unit", "Computer Power Unit", "Central Program Utility", "Control Processing Unit", 0],
      ["35 + 45?", "70", "75", "80", "85", 2],
      ["Which account is used for savings?", "Savings account", "Loan account", "Credit bill", "Demat only", 0],
      ["Full form of PDF?", "Portable Document Format", "Personal Data File", "Public Document Form", "Printed Data Format", 0],
      ["Opposite of Debit?", "Credit", "Loss", "Cash", "Loan", 0],
      ["What is SBI Clerk?", "Bank clerical staff role", "Bank owner", "Customer", "Branch manager", 0]
    ])
  },
  {
    examId: 15,
    questions: makeQuestions([
      ["Capital of Odisha?", "Cuttack", "Bhubaneswar", "Puri", "Sambalpur", 1],
      ["Famous temple in Puri?", "Sun Temple", "Jagannath Temple", "Lingaraj Temple", "Konark Temple", 1],
      ["Famous festival in Puri?", "Rath Yatra", "Diwali", "Baisakhi", "Onam", 0],
      ["Official language of Odisha?", "Hindi", "Odia", "Bengali", "Telugu", 1],
      ["Who is Utkal Gourav?", "Madhusudan Das", "Gopabandhu Das", "Biju Patnaik", "Fakir Mohan", 0],
      ["Where is Konark Sun Temple?", "Puri district", "Ganjam district", "Koraput district", "Balasore district", 0],
      ["Famous lake in Odisha?", "Chilika Lake", "Dal Lake", "Wular Lake", "Sambhar Lake", 0],
      ["Which sea is along Odisha's coast?", "Arabian Sea", "Bay of Bengal", "Red Sea", "Black Sea", 1],
      ["Odisha Day is celebrated on?", "1 April", "15 August", "26 January", "2 October", 0],
      ["Which river flows through Odisha?", "Mahanadi", "Yamuna", "Narmada", "Kaveri", 0],
      ["Which city is famous for silver filigree?", "Cuttack", "Puri", "Rourkela", "Baripada", 0],
      ["Who founded Utkal Sammilani?", "Madhusudan Das", "Nehru", "Gandhi", "Subhas Bose", 0],
      ["National animal of India?", "Tiger", "Lion", "Elephant", "Deer", 0],
      ["Capital of India?", "New Delhi", "Mumbai", "Kolkata", "Chennai", 0],
      ["Who wrote India's national anthem?", "Rabindranath Tagore", "Bankim Chandra", "Sarojini Naidu", "Premchand", 0],
      ["Fundamental Rights are in which part?", "Part I", "Part II", "Part III", "Part IV", 2],
      ["Largest Indian state by area?", "Rajasthan", "Odisha", "Goa", "Punjab", 0],
      ["Smallest continent?", "Asia", "Australia", "Africa", "Europe", 1],
      ["First President of India?", "Rajendra Prasad", "Nehru", "Patel", "Kalam", 0],
      ["Full form of OPSC?", "Odisha Public Service Commission", "Odisha Police Service Council", "Office Public Staff Committee", "Odisha Professional Selection Centre", 0]
    ])
  },
  {
    examId: 16,
    questions: makeQuestions([
      ["Capital of Odisha?", "Bhubaneswar", "Puri", "Cuttack", "Berhampur", 0],
      ["Utkal Divas is celebrated on?", "1 April", "15 August", "26 January", "2 October", 0],
      ["Famous lake in Odisha?", "Chilika", "Dal", "Wular", "Sambhar", 0],
      ["Official language of Odisha?", "Hindi", "Odia", "Bengali", "Tamil", 1],
      ["25 + 25?", "40", "45", "50", "55", 2],
      ["Who is Utkal Gourav?", "Madhusudan Das", "Biju Patnaik", "Gopabandhu Das", "Fakir Mohan", 0],
      ["Jagannath Temple is in which city?", "Puri", "Rourkela", "Sambalpur", "Balasore", 0],
      ["12 × 4?", "36", "42", "48", "52", 2],
      ["Which river is important in Odisha?", "Mahanadi", "Yamuna", "Nile", "Thames", 0],
      ["National bird of India?", "Peacock", "Parrot", "Eagle", "Crow", 0],
      ["States in India?", "27", "28", "29", "30", 1],
      ["Red Planet?", "Mars", "Venus", "Jupiter", "Saturn", 0],
      ["100 divided by 4?", "20", "25", "30", "40", 1],
      ["Largest ocean?", "Pacific", "Indian", "Atlantic", "Arctic", 0],
      ["Which city is famous for Rath Yatra?", "Puri", "Cuttack", "Bhubaneswar", "Sambalpur", 0],
      ["Opposite of Success?", "Victory", "Failure", "Achievement", "Progress", 1],
      ["Days in a normal year?", "364", "365", "366", "367", 1],
      ["National flower of India?", "Lotus", "Rose", "Lily", "Jasmine", 0],
      ["First Prime Minister of India?", "Jawaharlal Nehru", "Rajendra Prasad", "Patel", "Gandhi", 0],
      ["Full form of OSSC?", "Odisha Staff Selection Commission", "Odisha State Service Council", "Office Staff Selection Committee", "Odisha School Service Centre", 0]
    ])
  },
  {
    examId: 17,
    questions: makeQuestions([
      ["Capital of Odisha?", "Bhubaneswar", "Cuttack", "Puri", "Berhampur", 0],
      ["Full form of RI?", "Revenue Inspector", "Railway Inspector", "Regional Institute", "Rural Inspector", 0],
      ["Which lake is located in Odisha?", "Chilika", "Dal", "Wular", "Pulicat", 0],
      ["50 + 50?", "90", "95", "100", "105", 2],
      ["Official language of Odisha?", "Odia", "Hindi", "Tamil", "Punjabi", 0],
      ["Which festival is celebrated in Puri?", "Rath Yatra", "Pongal", "Onam", "Bihu", 0],
      ["Which river flows through Odisha?", "Mahanadi", "Ganga", "Yamuna", "Kaveri", 0],
      ["15 × 3?", "35", "40", "45", "50", 2],
      ["National animal of India?", "Tiger", "Lion", "Elephant", "Deer", 0],
      ["1 hectare equals?", "1000 square metres", "10000 square metres", "100 square metres", "500 square metres", 1],
      ["Instrument used to measure land angles?", "Theodolite", "Thermometer", "Barometer", "Speedometer", 0],
      ["Who is Utkal Gourav?", "Madhusudan Das", "Gandhi", "Nehru", "Patel", 0],
      ["Capital of India?", "New Delhi", "Mumbai", "Kolkata", "Chennai", 0],
      ["Sides of a rectangle?", "3", "4", "5", "6", 1],
      ["Largest Indian state by area?", "Rajasthan", "Odisha", "Goa", "Kerala", 0],
      ["20% of 100?", "10", "15", "20", "25", 2],
      ["City famous for silver filigree in Odisha?", "Cuttack", "Puri", "Sambalpur", "Koraput", 0],
      ["Odisha Day?", "1 April", "15 August", "26 January", "2 October", 0],
      ["Full form of ARI?", "Assistant Revenue Inspector", "Advanced Railway Inspector", "Assistant Road Inspector", "Area Research Institute", 0],
      ["Amin mainly relates to?", "Land measurement", "Banking", "Teaching", "Medicine", 0]
    ])
  },
  {
    examId: 18,
    questions: makeQuestions([
      ["Capital of Odisha?", "Bhubaneswar", "Cuttack", "Puri", "Rourkela", 0],
      ["Emergency police number in India?", "100", "101", "102", "108", 0],
      ["20 + 40?", "50", "55", "60", "65", 2],
      ["National animal of India?", "Tiger", "Lion", "Elephant", "Horse", 0],
      ["Which organ pumps blood?", "Heart", "Brain", "Lungs", "Kidney", 0],
      ["Full form of FIR?", "First Information Report", "Final Investigation Record", "First Indian Rule", "Formal Information Request", 0],
      ["Famous festival in Puri?", "Rath Yatra", "Onam", "Pongal", "Bihu", 0],
      ["9 × 6?", "45", "54", "63", "72", 1],
      ["Gas necessary for breathing?", "Oxygen", "Carbon dioxide", "Hydrogen", "Helium", 0],
      ["Who is Netaji?", "Subhas Chandra Bose", "Bhagat Singh", "Nehru", "Patel", 0],
      ["National bird of India?", "Peacock", "Parrot", "Eagle", "Crow", 0],
      ["Full form of IPC?", "Indian Penal Code", "Indian Police Council", "Internal Public Code", "Indian Public Committee", 0],
      ["Famous lake in Odisha?", "Chilika", "Dal", "Wular", "Sambhar", 0],
      ["100 divided by 5?", "10", "15", "20", "25", 2],
      ["Direction of sunrise?", "East", "West", "North", "South", 0],
      ["Colours in Indian flag?", "2", "3", "4", "5", 1],
      ["Capital of India?", "New Delhi", "Mumbai", "Chennai", "Kolkata", 0],
      ["Which body part helps us hear?", "Eyes", "Ears", "Nose", "Hands", 1],
      ["Republic Day?", "26 January", "15 August", "2 October", "1 April", 0],
      ["Full form of SI in police?", "Sub Inspector", "Senior Instructor", "Security Inspector", "State Investigator", 0]
    ])
  },
  {
    examId: 19,
    questions: makeQuestions([
      ["Capital of Odisha?", "Bhubaneswar", "Cuttack", "Puri", "Sambalpur", 0],
      ["Full form of SI?", "Sub Inspector", "Senior Inspector", "Security Instructor", "State Investigator", 0],
      ["Fundamental Rights are in which part?", "Part I", "Part II", "Part III", "Part IV", 2],
      ["15 × 5?", "65", "70", "75", "80", 2],
      ["First President of India?", "Rajendra Prasad", "Nehru", "Patel", "Kalam", 0],
      ["Official language of Odisha?", "Odia", "Hindi", "Bengali", "Telugu", 0],
      ["Full form of FIR?", "First Information Report", "Final Investigation Record", "First Indian Rule", "Formal Internal Report", 0],
      ["National animal of India?", "Tiger", "Lion", "Elephant", "Deer", 0],
      ["100 divided by 4?", "20", "25", "30", "40", 1],
      ["Which lake is located in Odisha?", "Chilika", "Dal", "Wular", "Sambhar", 0],
      ["Which gas do plants absorb?", "Oxygen", "Carbon dioxide", "Hydrogen", "Helium", 1],
      ["Who is Utkal Gourav?", "Madhusudan Das", "Gopabandhu Das", "Biju Patnaik", "Fakir Mohan", 0],
      ["National bird of India?", "Peacock", "Parrot", "Eagle", "Crow", 0],
      ["Which river is important in Odisha?", "Mahanadi", "Yamuna", "Nile", "Thames", 0],
      ["Opposite of Justice?", "Fairness", "Injustice", "Equality", "Truth", 1],
      ["States in India?", "27", "28", "29", "30", 1],
      ["Independence Day?", "15 August", "26 January", "2 October", "1 April", 0],
      ["Which organ controls the human body?", "Heart", "Brain", "Lungs", "Kidney", 1],
      ["Full form of IPC?", "Indian Penal Code", "Indian Police Council", "Internal Public Code", "Indian Public Committee", 0],
      ["Jagannath Temple is in which city?", "Puri", "Cuttack", "Bhubaneswar", "Rourkela", 0]
    ])
  },
  {
    examId: 20,
    questions: makeQuestions([
      ["Full form of NDA?", "National Defence Academy", "National Digital Authority", "New Defence Agency", "National Development Academy", 0],
      ["Capital of India?", "New Delhi", "Mumbai", "Kolkata", "Chennai", 0],
      ["12 × 5?", "50", "55", "60", "65", 2],
      ["Supreme Commander of Indian Armed Forces?", "Prime Minister", "President", "Defence Minister", "Chief Justice", 1],
      ["National animal of India?", "Tiger", "Lion", "Elephant", "Horse", 0],
      ["Which organisation is the Indian Army part of?", "Indian Armed Forces", "Indian Railways", "RBI", "ISRO", 0],
      ["Gas essential for breathing?", "Oxygen", "Hydrogen", "Helium", "Carbon dioxide", 0],
      ["100 divided by 10?", "5", "10", "15", "20", 1],
      ["Red Planet?", "Mars", "Venus", "Earth", "Jupiter", 0],
      ["Sides of a triangle?", "2", "3", "4", "5", 1],
      ["Army Day in India?", "15 January", "26 January", "15 August", "2 October", 0],
      ["National bird of India?", "Peacock", "Parrot", "Eagle", "Crow", 0],
      ["Unit of force?", "Newton", "Watt", "Joule", "Volt", 0],
      ["Direction of sunrise?", "East", "West", "North", "South", 0],
      ["25% of 200?", "25", "40", "50", "75", 2],
      ["First Prime Minister of India?", "Jawaharlal Nehru", "Rajendra Prasad", "Patel", "Gandhi", 0],
      ["Largest ocean?", "Pacific", "Indian", "Atlantic", "Arctic", 0],
      ["National flower of India?", "Lotus", "Rose", "Lily", "Jasmine", 0],
      ["Hours in a day?", "12", "18", "24", "36", 2],
      ["Full form of NCC?", "National Cadet Corps", "National Civil Council", "New Cadet Committee", "National Command Centre", 0]
    ])
  }
];

async function seedQuestions() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully!");

    let totalQuestions = 0;

    for (const item of questionSets) {
      if (item.questions.length !== 20) {
        throw new Error(`Exam ${item.examId} does not have exactly 20 questions.`);
      }

      const result = await Exam.updateOne(
        { examId: item.examId },
        { $set: { questions: item.questions } }
      );

      if (result.matchedCount === 0) {
        console.log(`Exam ${item.examId} not found in MongoDB.`);
      } else {
        totalQuestions += item.questions.length;
        console.log(`Exam ${item.examId}: 20 questions added successfully.`);
      }
    }

    console.log(`Completed! Total questions added: ${totalQuestions}`);
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedQuestions();

