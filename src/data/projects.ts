import type { Project } from "@/types/content";

/**
 * EVERY PROJECT ON THE SITE LIVES IN THIS LIST.
 *
 * To add one, copy a whole block from "{" to "}," and change the text.
 * The card, the filter, the case-study page, the skill links, the sitemap
 * and the social preview image are all created from it.
 *
 * Text that starts with "TODO:" is hidden on the live site.
 * Full instructions: docs/ADDING-CONTENT.md
 */
export const projects: Project[] = [
  {
    slug: "customer-retention-analytics",
    title: "Customer retention and revenue risk",
    summary:
      "Finds which good customers a UK online retailer is losing, what they were worth, and who to call first.",
    categories: ["data-analytics"],
    featured: true,
    year: "2026",
    context: "Personal project",
    stack: ["SQL", "PostgreSQL", "Python", "Pandas", "Power BI", "Git", "GitHub"],
    methods: ["RFM segmentation", "Cohort analysis"],
    cover: "retention",
    githubUrl: "https://github.com/MdNaveeth2003/customer-retention-analytics",
    caseStudy: {
      problem: [
        "A retailer can see its total sales but not which of its good customers have quietly stopped buying. By the time revenue drops, those customers are gone.",
      ],
      objective: [
        "Work out who the retailer is losing, how much they used to spend, and which of them to contact first.",
      ],
      dataset: {
        text: [
          "More than a million transactions from a UK online gift retailer, December 2009 to December 2011.",
        ],
        sourceName: "Online Retail II, UCI Machine Learning Repository (CC BY 4.0)",
        sourceUrl: "https://archive.ics.uci.edu/dataset/502/online+retail+ii",
      },
      methodology: [
        "Load the workbook into PostgreSQL unchanged, then label every row as a sale, cancellation, duplicate or fee.",
        "Score each customer on how recently they bought, how often, and how much they spent after cancellations.",
        "Group customers by the month of their first purchase and follow how many return.",
      ],
      implementation: [
        "Raw, clean and analytics tables are kept separate, so any number can be traced back to its source row.",
        "Python scripts run the SQL in order and compare row counts and values with the original file.",
        "A three-page Power BI report reads the finished tables.",
        "32 automated tests check the logic on small samples where the right answer is known.",
      ],
      results: {
        figures: [
          { value: "287", label: "good customers who had gone quiet" },
          { value: "£934,885", label: "they spent in their last active year" },
          { value: "39%", label: "of that money came from just 20 of them" },
        ],
        text: [
          "The recommendation is to call those 20 customers first and ask why they stopped, then count how many order again within 90 days.",
          "About 23 in 100 new customers buy again the next month. The £934,885 is past spending, not a forecast of what could be won back.",
        ],
      },
      screenshots: [
        {
          src: "/images/projects/retention-cohorts.png",
          alt: "Power BI page with a line chart of average monthly retention, a bar chart of new customers per month, and a table of retention by month of first purchase.",
          caption: "Retention page: the share of new customers who come back, month by month.",
          width: 850,
          height: 542,
        },
        {
          src: "/images/projects/retention-win-back.png",
          alt: "Power BI page listing at-risk customers with last purchase date, days since purchase, orders and spend, above a short plan for contacting them.",
          caption: "Win-back page: the list of customers to contact, with a plan for the calls.",
          width: 953,
          height: 521,
        },
      ],
      challenges: [
        {
          challenge: "The two yearly sheets share 22,523 rows, which would have counted £377,488 twice.",
          solution: "Labelled the overlap as duplicates before any totals were calculated.",
        },
        {
          challenge: "One customer looked like the eighth biggest at £168,472.50, but had cancelled almost everything and really spent £2.90.",
          solution: "Ranked every customer on spend after cancellations.",
        },
        {
          challenge: "A simple rule for spotting real product codes also removed some real products.",
          solution: "Checked every excluded code by hand.",
        },
      ],
      future: [
        "Contact a random half of a larger at-risk group and compare how many return with the half not contacted.",
      ],
    },
  },
  {
    slug: "inventory-reorder-planner",
    title: "Inventory reorder planner",
    summary:
      "An Excel tool that tells a buyer what to reorder, when and how much across 3,780 products, tested on past sales.",
    categories: ["data-analytics"],
    featured: true,
    year: "2026",
    context: "Personal project",
    stack: ["Excel", "Python", "Pandas", "NumPy", "SQL", "Git", "GitHub"],
    methods: ["ABC analysis", "Safety stock", "Backtesting"],
    cover: "inventory",
    githubUrl: "https://github.com/MdNaveeth2003/inventory-reorder-planner",
    caseStudy: {
      problem: [
        "A buyer responsible for thousands of products cannot study each one. Ordering too late loses sales, and ordering too much ties up money in stock.",
      ],
      objective: [
        "Give the buyer a workbook that shows what to order today, and test whether its rule would have worked on past weeks.",
      ],
      dataset: {
        text: [
          "51 trading weeks of real demand for 3,780 products, taken from the data cleaned in the customer retention project.",
          "Supplier lead times, service levels and stock on hand are assumptions, because the source data does not include them.",
        ],
        sourceName: "Online Retail II, UCI Machine Learning Repository (CC BY 4.0)",
        sourceUrl: "https://archive.ics.uci.edu/dataset/502/online+retail+ii",
      },
      methodology: [
        "Rank products by their share of sales, so attention goes to the few that matter most.",
        "Set a reorder point for each product: average weekly sales multiplied by lead time, plus safety stock.",
        "Replay the rule over 35 past weeks and measure how often it would have covered demand.",
      ],
      implementation: [
        "The buyer types stock on hand and every result updates through live Excel formulas.",
        "Lead times, service levels and seasonal adjustment sit on one settings sheet.",
        "A Python script recalculates all 3,780 products and compares them with the workbook. It found no mismatches.",
      ],
      results: {
        figures: [
          { value: "22%", label: "of products bring in 80% of sales" },
          { value: "78%", label: "of the time the textbook formula met demand for top products (target 95%)" },
          { value: "4 times", label: "the safety stock was needed to reach about 95%" },
        ],
        text: [
          "The formula is a starting point, not an answer. Extra safety stock should go only to the top products, and seasonal items need a check by hand.",
          "628 products sold nothing in the last 13 weeks, so the tool sends them for review and does not reorder them.",
        ],
      },
      screenshots: [
        {
          src: "/images/projects/inventory-summary.png",
          alt: "Excel summary sheet showing product totals, the ten products that bring in the most money with order status, a product lookup, and charts of weekly units and sales share.",
          caption: "Summary sheet: orders due, the top ten products and a product lookup.",
          width: 915,
          height: 840,
        },
      ],
      challenges: [
        {
          challenge: "Demand is hard to predict. Only 201 of 3,780 products sell steadily from week to week.",
          solution: "Labelled each product as steady, variable or erratic so the buyer knows how far to trust its number.",
        },
        {
          challenge: "The most recent weeks are the Christmas peak, which inflates orders for the quieter months after it.",
          solution: "Added a seasonal adjustment in settings and a clear warning to check seasonal items by hand.",
        },
      ],
      future: ["Give seasonal products their own forecast, based on the same weeks in the previous year."],
    },
  },
  {
    slug: "complaint-operations-dashboard",
    title: "Complaint operations dashboard",
    summary:
      "Shows which companies answer customers late, using 1.86 million real financial complaints in PostgreSQL and Power BI.",
    categories: ["data-analytics"],
    featured: true,
    year: "2026",
    context: "Personal project",
    stack: ["SQL", "PostgreSQL", "Power BI", "Python", "Git", "GitHub"],
    methods: ["Star schema", "Data modelling"],
    cover: "bars",
    githubUrl: "https://github.com/MdNaveeth2003/complaint-operations-dashboard",
    caseStudy: {
      problem: [
        "A service team that watches one overall late rate can miss where customers are really being let down. Here, 99.5% of complaints were answered on time, which looked healthy.",
      ],
      objective: ["Find out which products and companies answer late, and whether the overall figure is hiding them."],
      dataset: {
        text: [
          "1,859,027 complaints received from April to June 2026, published by the US Consumer Financial Protection Bureau.",
          "A complaint is what a consumer reported, not a proven fault.",
        ],
        sourceName: "Consumer complaint archive, US Consumer Financial Protection Bureau",
        sourceUrl:
          "https://www.consumerfinance.gov/foia-requests/foia-electronic-reading-room/cfpb-consumer-complaint-database-narratives-archive/",
      },
      methodology: [
        "Load three monthly files into PostgreSQL unchanged, then build a star schema: one table of complaints linked to company, product, issue and date.",
        "Compare row counts, late replies and product totals with the original files.",
        "Separate credit reporting, which is 91% of complaints, and compare late replies across everything else.",
      ],
      implementation: [
        "Python reads the zip files row by row, so 1.86 million complaints load without being unpacked.",
        "SQL answers the business questions with joins, filtered counts and window functions.",
        "A three-page Power BI report covers late replies, credit bureaus and a lookup for any company.",
      ],
      results: {
        figures: [
          { value: "36.5%", label: "of student loan complaints were answered late" },
          { value: "41%", label: "of late replies came from two student loan names" },
          { value: "0.5%", label: "overall late rate, which hid the problem" },
        ],
        text: [
          "The recommendation is to track the late rate by product instead of one overall figure, and to start with student loan servicing. The 41% leaves out credit reporting.",
          "The data says whether a reply was on time, but not how many days it took. One of the two names appears to be a general label for student aid servicers, not a single company.",
        ],
      },
      screenshots: [
        {
          src: "/images/projects/complaints-late-replies.png",
          alt: "Power BI page showing 167,019 complaints, 7,756 late replies and a 4.6% late rate, with bar charts of late replies by company and late rate by product.",
          caption: "Late replies page: who answers late, and for which products.",
          width: 1160,
          height: 640,
        },
        {
          src: "/images/projects/complaints-company-lookup.png",
          alt: "Power BI page with a company selector, four headline figures, a bar chart of the most common issues and a column chart of complaints per month.",
          caption: "Company lookup page: one company's complaints, late rate and main issues.",
          width: 1157,
          height: 652,
        },
      ],
      challenges: [
        {
          challenge: "Credit reporting is 91% of complaints and almost never late, so it hid the problem everywhere else.",
          solution: "Reported it on its own page and measured late replies without it.",
        },
        {
          challenge: "Complaints ending in relief rose from 24% to 35% in three months, which looked like an industry-wide improvement.",
          solution: "Split the figure by company. Most of the rise came from one credit bureau, and the data cannot say why.",
        },
      ],
      future: ["Add more months, to separate lasting problems from seasonal ones."],
    },
  },
  {
    slug: "traffic-volume-prediction",
    title: "Traffic volume prediction for smart cities",
    summary:
      "Tests when deep learning is worth using over classical machine learning for forecasting motorway traffic.",
    categories: ["machine-learning", "deep-learning"],
    featured: true,
    year: "2026",
    context: "MSc project",
    stack: ["Python", "PyTorch", "scikit-learn", "XGBoost", "Jupyter Notebook"],
    methods: ["Machine learning", "Deep learning", "Predictive modelling", "Model evaluation"],
    cover: "traffic",
    githubUrl: "",
    demoUrl: "",
    caseStudy: {
      problem: [
        "Deep learning models cost more to train and run than classical ones. A city planning traffic forecasts needs to know when that cost buys better predictions.",
      ],
      objective: [
        "Find the conditions under which deep learning beats classical machine learning, looking at how far ahead the forecast goes and how much history the model learns from.",
      ],
      dataset: {
        text: ["Hourly traffic volume on Interstate 94 in Minnesota, with weather and holiday information."],
        sourceName: "Metro Interstate Traffic Volume, UCI Machine Learning Repository",
        sourceUrl: "https://archive.ics.uci.edu/dataset/492/metro+interstate+traffic+volume",
      },
      methodology: [
        "Compare three classical models (random forest, support vector regression and XGBoost) with two recurrent networks (LSTM and GRU).",
        "Vary the forecast horizon and the length of training history together, so the comparison covers a range of conditions and not a single setting.",
      ],
      implementation: [
        "The recurrent networks are built in PyTorch.",
        "TODO: Describe the experiment pipeline and the demo app.",
      ],
      results: {
        figures: [],
        text: ["TODO: Add the main finding and the error scores from your report."],
      },
      screenshots: [],
      challenges: [{ challenge: "TODO: Add a challenge", solution: "TODO: Add how you solved it" }],
      future: ["TODO: Add what you would do next."],
    },
  },
  {
    slug: "image-forgery-detection",
    title: "Image forgery detection",
    summary:
      "Spots edited photos by combining compression-error analysis with a neural network that focuses on suspicious regions.",
    categories: ["deep-learning", "artificial-intelligence"],
    featured: true,
    year: "2025",
    context: "B.Tech final-year project, built with a partner",
    stack: ["Python", "Streamlit"],
    methods: ["Deep learning", "CNN", "Transfer learning"],
    cover: "tamper",
    githubUrl: "",
    demoUrl: "",
    caseStudy: {
      problem: [
        "Edited photos are easy to make and hard to spot by eye, which weakens trust in images used as evidence or news.",
      ],
      objective: ["Classify whether a photo has been tampered with, and make the check usable through a simple web app."],
      dataset: { text: ["TODO: Name the image dataset used for training and link to it."] },
      methodology: [
        "Use error level analysis, which re-saves a photo and measures how each area reacts. Edited areas often react differently from the rest.",
        "Feed the result to EfficientNetB3 with a CBAM attention module, which helps the network concentrate on the parts of the image that matter.",
      ],
      implementation: ["The trained model is served through a Streamlit app where a user can check a photo."],
      results: { figures: [], text: ["TODO: Add verified results."] },
      screenshots: [],
      challenges: [{ challenge: "TODO: Add a challenge", solution: "TODO: Add how you solved it" }],
      future: [
        "Report precision, recall and F1 score. The original evaluation measured accuracy only, which can hide weak performance on one class.",
      ],
    },
  },
  {
    slug: "toxic-comment-classification",
    title: "Toxic comment classification",
    summary:
      "Flags six kinds of harmful language in online comments, where a single comment can belong to several at once.",
    categories: ["machine-learning", "artificial-intelligence"],
    featured: false,
    year: "2026",
    context: "My model within a group project, MSc module",
    stack: ["Python", "scikit-learn", "Flask"],
    methods: ["NLP", "Machine learning", "Model evaluation"],
    cover: "labels",
    githubUrl: "",
    demoUrl: "",
    caseStudy: {
      problem: [
        "Moderators cannot read every comment. A useful filter has to say what is wrong with a comment, not only that something is.",
      ],
      objective: ["Predict six separate labels for each comment, including the rare ones."],
      dataset: {
        text: ["159,571 labelled comments from the Jigsaw toxic comment dataset, with six yes-or-no labels each."],
        sourceName: "Jigsaw Toxic Comment Classification Challenge, Kaggle",
        sourceUrl: "https://www.kaggle.com/c/jigsaw-toxic-comment-classification-challenge",
      },
      methodology: [
        "Treat each label as its own yes-or-no question, an approach called binary relevance.",
        "Use logistic regression with balanced class weights, so rare labels are not ignored.",
      ],
      implementation: ["The final model is served through a Flask app."],
      results: {
        figures: [
          { value: "0.982", label: "ROC-AUC on the test set" },
          { value: "0.568", label: "macro F1 score on the test set" },
        ],
        text: [
          "The model ranks harmful comments well. The lower F1 score, which weighs all six labels equally, shows how hard the rare labels remain.",
        ],
      },
      screenshots: [],
      challenges: [
        {
          challenge: "I found that my tuning step had leaked information, which can make tuning scores look better than they should.",
          solution: "Disclosed it in the report instead of hiding it. I did not rerun the experiment.",
        },
      ],
      future: ["Rerun the tuning without the leak and compare the scores."],
    },
  },
  {
    slug: "fruit-freshness-detection",
    title: "Fruit freshness detection",
    summary:
      "Tells fresh fruit from rotten using colour and texture measurements and classical models, with no deep learning.",
    categories: ["machine-learning", "artificial-intelligence"],
    featured: false,
    year: "2026",
    context: "Group project, MSc module",
    stack: ["Python", "scikit-learn", "Streamlit", "Jupyter Notebook"],
    methods: ["Machine learning", "Model evaluation", "Feature engineering"],
    cover: "histogram",
    githubUrl: "",
    demoUrl: "",
    caseStudy: {
      problem: ["Sorting fruit by eye is slow and inconsistent. Many image-based alternatives need large neural networks."],
      objective: [
        "Sort photos into six classes, fresh and rotten apples, bananas and oranges, using classical methods only.",
      ],
      dataset: { text: ["Photos of apples, bananas and oranges, each labelled fresh or rotten.", "TODO: Name the image dataset and link to it."] },
      methodology: [
        "Describe each photo with colour histograms and two kinds of texture measurement (GLCM and multi-scale local binary patterns).",
        "Compare a support vector machine, random forest and k-nearest neighbours, and explore the groupings with k-means.",
      ],
      implementation: ["Six notebooks cover the pipeline from features to evaluation, and a Streamlit app runs the final model."],
      results: {
        figures: [
          { value: "98.52%", label: "test accuracy with the support vector machine" },
          { value: "0.985", label: "macro F1 score on the test set" },
        ],
        text: ["The support vector machine was the strongest model. These scores are for the project's own test photos."],
      },
      screenshots: [],
      challenges: [{ challenge: "TODO: Add a challenge", solution: "TODO: Add how you solved it" }],
      future: ["TODO: Add what you would do next."],
    },
  },
];
