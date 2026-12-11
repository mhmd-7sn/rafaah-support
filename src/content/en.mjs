const p = (html) => ({ type: "p", html });
const h3 = (html) => ({ type: "h3", html });
const ol = (items) => ({ type: "ol", items });
const ul = (items) => ({ type: "ul", items });
const note = (html, tone) => ({ type: "note", html, tone });
const table = (headers, rows, caption) => ({ type: "table", headers, rows, caption });
const figure = (src, alt, caption) => ({ type: "figure", src, alt, caption });
const cards = (items) => ({ type: "cards", items });

export const pages = [
  {
    slug: "",
    nav: "Getting started",
    kicker: "Start here",
    title: "Getting started with RAFAAH.ai",
    description:
      "Sign in to RAFAAH.ai with Google, learn the navigation, and switch between English and Arabic.",
    lede:
      "RAFAAH.ai tracks stocks, crypto, real estate, cash and fixed deposits, and precious metals on one dashboard, along with passive income, zakat, a monthly report, and broker auto-sync.",
    appPath: "",
    sections: [
      {
        id: "sign-in",
        title: "Sign in with Google",
        blocks: [
          p("Sign-in is Google only. There is no email-and-password form."),
          ol([
            "Open <a href=\"https://app.rafaah.ai\">app.rafaah.ai</a>. The app sends you to the sign-in page: <bdi>/en/login</bdi> in English, or <bdi>/ar/login</bdi> in Arabic.",
            "The headline reads <strong>All your wealth. One dashboard.</strong> Six cards describe the product: <strong>Portfolio evolution</strong>, <strong>Allocation breakdown</strong>, <strong>P&amp;L tracking</strong>, <strong>Passive income</strong>, <strong>Monthly wealth report</strong>, and <strong>Broker auto-sync</strong> (Binance, Alpaca, IBKR).",
            "Click <strong>Continue with Google</strong>.",
            "On Google’s page, choose the Google account you want to use. This guide does not cover Google’s own sign-in fields.",
            "When Google finishes, RAFAAH.ai opens your Dashboard.",
          ]),
          p("The sign-in footer says <strong>Free to start · no card required</strong>. A globe icon on that page switches its language before you sign in."),
          figure(
            "/images/login-en.png",
            "Public English sign-in page for RAFAAH.ai, with the headline All your wealth. One dashboard. and a Continue with Google button.",
            "The public English sign-in page. Sample figures on the cards are part of that marketing screen, not a customer’s portfolio.",
          ),
          note("<p>In Arabic the headline is <strong>كل ثروتك. لوحة واحدة.</strong> and the button is <strong>المتابعة باستخدام جوجل</strong>. The layout is mirrored, right to left.</p>"),
        ],
      },
      {
        id: "navigation",
        title: "The navigation layout",
        blocks: [
          p("After you sign in, the same bar stays at the top of the app."),
          ul([
            "The <strong>RAFAAH.ai</strong> logo returns you to the Dashboard.",
            "<strong>Dashboard</strong> — the portfolio summary.",
            "<strong>Financial Overview</strong> — income, debt, expenses, and net income.",
            "<strong>Add Asset</strong> — add cash, stocks, real estate, crypto, or precious metals, or import a CSV.",
            "<strong>Pricing</strong> — Starter, Investor, and Whale.",
            "<strong>Contact Us</strong> — write to support.",
            "The globe opens <strong>English</strong> and <strong>العربية</strong>.",
            "The account button shows a letter from your name. It opens <strong>My Account</strong>, then <strong>Settings</strong> and <strong>Sign Out</strong>.",
          ]),
          p("The app footer reads “All rights reserved. © RAFAAH 2026” and links to <strong>RAFAAH AI Knowledge Center</strong>."),
          note("<p>Amounts in the app are your own. This help site never shows balances, account numbers, or email addresses. The product’s default currency is AED; you can change <strong>Default account currency</strong> under Settings → Personal Details.</p>"),
        ],
      },
      {
        id: "language",
        title: "Switch language",
        blocks: [
          ol([
            "Click the globe icon in the top navigation.",
            "Choose <strong>English</strong> or <strong>العربية</strong>. Both languages are listed.",
            "The address changes between <bdi>/en</bdi> and <bdi>/ar</bdi>. Arabic pages mirror to the right.",
          ]),
          p("Arabic names for the main screens: <strong>لوحة التحكم</strong> (Dashboard), <strong>النظرة المالية</strong> (Financial Overview), <strong>إضافة الأصول</strong> (Add Asset), <strong>الأسعار</strong> (Pricing), <strong>تواصل معنا</strong> (Contact Us), and <strong>الإعدادات</strong> (Settings)."),
          p("On Arabic pages, some figures use Arabic-Indic digits. The Zakat card may show currency as <bdi>د.إ.</bdi>, while other screens often keep <bdi>AED</bdi>. A few chart labels can stay in English. The Dashboard greeting uses <strong>مرحبا</strong>; the Add Asset page may greet you with <strong>سلام</strong>."),
        ],
      },
      {
        id: "topics",
        title: "Where to go next",
        blocks: [
          cards([
            { href: "{{dashboard}}", title: "Dashboard", text: "Portfolio value, passive income, zakat, the monthly report, and the chart." },
            { href: "{{assets}}", title: "Assets and transactions", text: "Open a class, then view, edit, or delete a transaction." },
            { href: "{{financial-overview}}", title: "Financial overview", text: "Income, debt, expenses, net income, and adding a debt." },
            { href: "{{add-asset}}", title: "Add an asset", text: "Cash and fixed deposits, stocks, crypto, property, metals, and CSV." },
            { href: "{{linking}}", title: "Link a broker", text: "IBKR, Alpaca, Binance, and Binance.US, read-only." },
            { href: "{{settings}}", title: "Settings", text: "Profile, finances, plans, invites, and deleting the account." },
            { href: "{{pricing}}", title: "Plans and pricing", text: "Starter, Investor, and Whale, monthly or yearly." },
            { href: "{{contact}}", title: "Contact", text: "Send a message. Replies are usually within 24 hours." },
            { href: "{{faq}}", title: "FAQ", text: "Why the chart and the portfolio card disagree, and similar questions." },
          ]),
        ],
      },
    ],
  },
  {
    slug: "dashboard",
    nav: "Dashboard",
    kicker: "Home screen",
    title: "Dashboard",
    description: "How to read portfolio value, total profit, passive income, zakat, the monthly report, the value chart, and the portfolio table.",
    lede: "The Dashboard (لوحة التحكم) is the one-screen summary of the whole portfolio. English is at /en and Arabic at /ar.",
    appPath: "",
    sections: [
      {
        id: "cards",
        title: "Summary cards",
        blocks: [
          p("Under a greeting and the label <strong>Portfolio</strong>, three cards lead the page."),
          ul([
            "<strong>Portfolio value</strong> (<strong>قيمة المحفظة</strong>) — total value across every asset class, with a small sparkline. This total includes cash and real estate.",
            "<strong>Total profit</strong> (<strong>إجمالي الأرباح</strong>) — profit or loss, with an up or down percentage since inception.",
            "<strong>Passive income</strong> (<strong>الدخل الساكن</strong>) — a <strong>Monthly / Yearly</strong> switch (<strong>شهري / سنوي</strong>). It only changes the figure between per month and per year. It does not edit anything.",
          ]),
          h3("Show passive income per year"),
          ol([
            "Find the <strong>Passive income</strong> card.",
            "Flip <strong>Monthly / Yearly</strong> to <strong>Yearly</strong>.",
            "Flip it back to <strong>Monthly</strong> when you want the monthly figure.",
          ]),
        ],
      },
      {
        id: "footnotes",
        title: "Footnotes under the cards",
        blocks: [
          p("Short lines under the cards explain how the numbers are built:"),
          ul([
            "“Across” and the number of asset classes.",
            "“Total profit/loss is calculated since inception.”",
            "“Cash and real estate assets are not included in the total profit.”",
            "“Real estate passive income is based on the rents values.”",
            "“Dividends' passive income is based on the last ex-dividend announcement.” A last-update month follows that sentence.",
            "“Fixed deposits passive income is based on the interest rate and deposit amount till the maturity date.”",
          ]),
        ],
      },
      {
        id: "zakat",
        title: "Zakat",
        blocks: [
          p("A <strong>Zakat</strong> banner (<strong>الزكاة</strong>) shows how many days remain until zakat is due, and a <strong>Show Zakat details</strong> link. The same banner also appears on Add Asset. The calculator is a Whale feature; see <a href=\"{{pricing}}\">Plans and pricing</a>."),
          ol([
            "Click <strong>Show Zakat details</strong>. The details open inline on the page, not in a popup.",
            "Read <strong>Progress toward the nisab</strong>, net zakatable wealth, <strong>Nisab (85g of gold)</strong>, <strong>Estimated Zakat</strong>, and the due date in Hijri and Gregorian.",
            "Click <strong>View full breakdown</strong> to expand further: <strong>Cash, gold and silver total</strong> and <strong>Deductible debts</strong>.",
          ]),
          note("<p>The disclaimer says this is an estimate and that you should confirm your zakat with a qualified scholar. Treat the figure as a guide, not a ruling.</p>"),
        ],
      },
      {
        id: "monthly-report",
        title: "Monthly Report",
        blocks: [
          p("<strong>Monthly Report</strong> (<strong>التقرير الشهري</strong>) is a Whale feature. It opens a modal titled <strong>Your Monthly Report</strong> for the previous month."),
          ol([
            "On the Dashboard, click <strong>Monthly Report</strong>.",
            "Read the card. The headline says how your wealth moved that month. <strong>Profit &amp; loss this month</strong> has an info icon: cash and real estate are excluded from that percentage.",
            "Under <strong>Asset Allocation</strong>, switch <strong>Percentage / Numbers</strong>. The classes listed are Cash, Real Estate, Crypto, Metals, and Stocks.",
            "Click <strong>Close</strong> when you are done.",
          ]),
          p("<strong>Share</strong> and <strong>Download</strong> export or share the report. The share sheet and the downloaded file were not opened for this guide, so use whichever option the app presents."),
        ],
      },
      {
        id: "chart",
        title: "Value chart and periods",
        blocks: [
          p("The chart is labeled <strong>Current value</strong>. It shows the value, the change in money and percent, and these period tabs: <strong>1 Week</strong>, <strong>1 Month</strong>, <strong>3 Months</strong>, <strong>6 Months</strong>, <strong>Year to Date</strong>, <strong>1 Year</strong>, <strong>5 Years</strong>, and <strong>Max</strong>. In Arabic the row runs from <strong>أسبوع واحد</strong> to <strong>الحد الأقصى</strong>."),
          p("Beside the chart: <strong>Period high</strong>, <strong>Period low</strong>, and <strong>Average</strong>. The area chart draws the average as a dotted line."),
          ol([
            "To change the period, click a tab above the chart.",
            "To zoom, drag horizontally across the chart. The hint reads: “Drag horizontally on the chart to zoom into a date range.”",
          ]),
          note("<p>Cash and real estate are not included in the portfolio evolution, so <strong>Current value</strong> on the chart is not the same number as the <strong>Portfolio value</strong> card. See <a href=\"{{faq}}#value-vs-chart\">why the two values differ</a>.</p>"),
        ],
      },
      {
        id: "table",
        title: "Portfolio table",
        blocks: [
          p("Columns are <strong>Name</strong>, <strong>Value</strong>, <strong>Gain</strong>, <strong>Allocation</strong>, and an arrow. Rows are <strong>Cash</strong> (<strong>نقد</strong>), <strong>Stock</strong> (<strong>أسهم</strong>), <strong>Crypto</strong> (<strong>عملات رقمية</strong>), <strong>Real Estate</strong> (<strong>عقارات</strong>), and <strong>Precious Metals</strong> (<strong>المعادن الثمينة</strong>, gold and silver)."),
          ul([
            "<strong>Add Asset</strong> in the table header goes to the add-asset screen.",
            "Click a row to open that asset class.",
            "<strong>Gain</strong> for Cash and Real Estate stays at 0.00%. Those classes are excluded from total profit.",
          ]),
        ],
      },
    ],
  },
  {
    slug: "assets",
    nav: "Assets & transactions",
    kicker: "Portfolio",
    title: "Asset classes and transactions",
    description: "Open stocks, crypto, cash, real estate, or precious metals, then view, edit, or delete a transaction.",
    lede: "Each row on the Dashboard opens one asset class. From there you can see groups, open a holding, and use the info, edit, and delete actions on a transaction.",
    appPath: "/stocks",
    sections: [
      {
        id: "pages",
        title: "Open an asset class",
        blocks: [
          ol([
            "On the Dashboard, click a row in the portfolio table.",
            "Or open the class directly: <a href=\"{{app:/stocks}}\">Stocks</a>, <a href=\"{{app:/crypto}}\">Crypto</a>, <a href=\"{{app:/cash}}\">Cash</a>, <a href=\"{{app:/real-estate}}\">Real estate</a>, or <a href=\"{{app:/precious-metals}}\">Precious metals</a>.",
          ]),
          p("The page shows the class title and an <strong>Add Asset</strong> button that opens that class’s create form. A <strong>Back</strong> link returns you toward the Dashboard."),
        ],
      },
      {
        id: "evolution",
        title: "Evolution chart",
        blocks: [
          p("Stocks, crypto, and precious metals show an <strong>Evolution</strong> chart with the same period tabs and the same stats as the Dashboard chart: period high, period low, and average."),
          p("Cash and real estate are not part of portfolio evolution. They show an empty state instead of a chart: <strong>No Asset Data</strong> — “Your asset evolution will appear here once you start adding assets… Start adding assets to see your progress.” Adding assets does not turn that empty state into a chart for these two classes."),
        ],
      },
      {
        id: "groups",
        title: "Groups",
        blocks: [
          p("Under the chart, holdings are <strong>Grouped by</strong> Stock/ETF, Coin Name, Bank Name, Property Type, or Carat, depending on the class. A donut chart says <strong>Click to view details</strong>."),
          p("Summary tiles: <strong>Groups</strong>, <strong>Total transactions/accounts</strong>, <strong>Total value</strong>, and <strong>Avg profit</strong> or <strong>Avg interest</strong>."),
          table(
            ["Class", "Table columns"],
            [
              ["Stocks, crypto, metals", "Name, Current Value, DCA (average cost), Allocation, Transactions, Profit, Actions"],
              ["Cash", "Bank Name, Balance, Allocation, Interest, Actions"],
              ["Real estate", "Property Type, Current Value, Allocation, Transactions, Actions"],
            ],
          ),
          p("Long lists use pagination such as “Page 1 of …”. Click the row, or its chevron, to open the group. A stock group is titled like “Stocks –” plus the symbol. The page has a <strong>Sell Asset</strong> button, a chart labeled “Showing history for” that symbol, and a “Transactions for” that symbol table."),
          note("<p><strong>Sell Asset</strong> was not opened, so this guide does not describe that form. To record a sell yourself, the add forms include operation type <strong>Buy</strong> or <strong>Sell</strong>.</p>"),
        ],
      },
      {
        id: "transactions",
        title: "Transaction details",
        blocks: [
          p("The transactions table columns are <strong>Operation</strong>, <strong>Cost</strong>, <strong>Value</strong>, <strong>Profit</strong>, <strong>Allocation</strong>, <strong>Operation date</strong>, and <strong>Actions</strong>."),
          ul([
            "<strong>Info</strong> opens read-only details.",
            "The <strong>pencil</strong> opens the edit wizard.",
            "The <strong>trash</strong> icon deletes.",
          ]),
        ],
      },
      {
        id: "edit",
        title: "Edit or delete",
        blocks: [
          p("Edit opens a full page, not a small dialog, at an address like <bdi>/en/stocks/…/edit</bdi>. It is the same three-step wizard as adding an asset: <strong>Get Started</strong> → <strong>Asset Details</strong> → <strong>Review</strong>. Fields are already filled. <strong>Delete Asset</strong> sits at the top. <strong>Back</strong> and <strong>Next</strong> move between steps."),
          ol([
            "Open the asset class, then the group, then find the transaction.",
            "Click the pencil.",
            "Change the fields you need.",
            "Click <strong>Next</strong> until you reach <strong>Review</strong>.",
            "Check the summary the app shows, then confirm. The Review step itself was not opened for this guide, so follow the summary on screen.",
          ]),
          note("<p><strong>Delete Asset</strong> removes that transaction or asset permanently. The confirmation prompt was not documented, so read whatever the app shows before you continue. The same caution applies to the trash icon.</p>", "warn"),
        ],
      },
    ],
  },
  {
    slug: "financial-overview",
    nav: "Financial overview",
    kicker: "Cash flow",
    title: "Financial overview",
    description: "Read monthly income, debt, expenses, and net income, and add or edit a debt.",
    lede: "Financial Overview (النظرة المالية) is the monthly cash-flow picture: income, debt, expenses, and what is left. It has no period tabs and no chart.",
    appPath: "/financial-overview",
    sections: [
      {
        id: "summary",
        title: "Summary tiles",
        blocks: [
          ul([
            "<strong>Total Income</strong> — per month.",
            "<strong>Monthly Debt</strong> — as a percent of income.",
            "<strong>Total Expenses</strong> — as a percent of income.",
            "<strong>Net Income</strong> — the percent saved.",
          ]),
          p("Salary and monthly expenses come from <a href=\"{{settings}}#finances\">Settings → Personal Finances</a>. Dividends, rent, and cash interest are calculated from the assets you track."),
        ],
      },
      {
        id: "income",
        title: "Monthly income",
        blocks: [
          p("The <strong>Monthly Income</strong> card shows the total and four lines, each with a “?” help icon: <strong>Salary</strong>, <strong>Stock dividends</strong>, <strong>Real Estate rent</strong>, and <strong>Cash Interest</strong>."),
          note("<p>Those help icons did not show readable tooltip text when the app was reviewed, so this guide does not invent a tooltip. Salary is the amount in Personal Finances. The other three lines come from tracked assets.</p>"),
        ],
      },
      {
        id: "debt",
        title: "Add or edit a debt",
        blocks: [
          p("The <strong>Monthly Debt</strong> card shows the total, the debt-to-income ratio, the original principal, and a list of debts. <strong>Add Debt</strong> (<strong>إضافة دين</strong>) opens a dialog."),
          h3("Add a debt"),
          ol([
            "Click <strong>Add Debt</strong>.",
            "Enter <strong>Debt Title</strong>.",
            "Enter <strong>Monthly Payment</strong> and its currency.",
            "Choose <strong>Debt Type</strong>: <strong>Personal Loan</strong>, <strong>Car Loan</strong>, <strong>Credit Card</strong>, <strong>Mortgage</strong>, or <strong>Other</strong>.",
            "Enter <strong>Principal Amount</strong> and its currency.",
            "Add <strong>Notes</strong> if you want. Notes are optional.",
            "Click <strong>Save</strong>. <strong>Cancel</strong> closes the dialog without saving.",
          ]),
          h3("Review, edit, or delete"),
          ul([
            "<strong>Info</strong> opens <strong>Debt Details</strong>, which is read-only. <strong>Close</strong> dismisses it.",
            "The <strong>pencil</strong> opens <strong>Edit Debt</strong> with the same fields. <strong>Cancel</strong> or <strong>Save</strong>.",
            "The <strong>trash</strong> icon is the delete control. A confirmation screen was not documented.",
          ]),
          note("<p>Debt totals inside Settings → Personal Finances are read-only and say they are managed via Financial Overview. Change debts here, not in that settings section.</p>"),
        ],
      },
      {
        id: "expenses",
        title: "Expenses and net income",
        blocks: [
          p("<strong>Monthly Expenses</strong> shows the total and the expenses-to-income ratio. You edit the expense amount in Settings → Personal Finances, not on this card."),
          p("<strong>Net Income</strong> shows the net amount, its ratio, and the breakdown <strong>Total Income − Monthly Debt − Total Expenses</strong>. It also shows <strong>Grand Total Expenses</strong> and that figure’s ratio to income."),
        ],
      },
    ],
  },
  {
    slug: "add-asset",
    nav: "Add an asset",
    kicker: "Add",
    title: "Add an asset",
    description: "Add cash and fixed deposits, stocks, crypto, real estate, and precious metals, or import a CSV.",
    lede: "Add Asset (إضافة الأصول) asks you to choose how to add an investment. The Zakat banner from the Dashboard is on this page too.",
    appPath: "/add-asset",
    sections: [
      {
        id: "choose",
        title: "Choose a type",
        blocks: [
          p("The prompt is “To get started, select how you want to add your investments.” Each create form is a three-step wizard in a left rail: <strong>Get Started</strong> → <strong>Asset Details</strong> → <strong>Review</strong>, with <strong>Back</strong> and <strong>Next</strong>. The Review step saves. It was not opened for this guide, so check the summary the app shows and then confirm."),
          table(
            ["Card", "How you add it"],
            [
              ["<strong>Add cash savings</strong> (إضافة مدخرات نقدية)", "Connect a bank (marked Soon) or add it manually"],
              ["<strong>Add stocks</strong>", "Connect a broker, or add the trade manually. Connecting is actually under Settings → Linked Accounts."],
              ["<strong>Add real estate</strong>", "Manual only"],
              ["<strong>Add crypto</strong>", "Connect a wallet, or add it manually. Documented exchange linking is in Linked Accounts."],
              ["<strong>Add precious metals</strong>", "Manual only"],
              ["<strong>Import from CSV</strong>", "Bulk upload, up to 50 rows"],
            ],
          ),
        ],
      },
      {
        id: "cash",
        title: "Cash and fixed deposits",
        blocks: [
          p("There is no separate fixed-deposit card. A fixed deposit is cash with account type <strong>Fixed Deposit</strong>. Its interest feeds the passive-income card."),
          p("Fields: <strong>Bank name</strong>; <strong>Account type</strong> (<strong>Current</strong>, <strong>Savings</strong>, or <strong>Fixed Deposit</strong>); <strong>Balance amount</strong> and currency (<strong>USD</strong>, <strong>SAR</strong>, <strong>AED</strong>, <strong>EGP</strong>, or <strong>QAR</strong>). For a fixed deposit, also <strong>Interest rate (%)</strong> and <strong>Maturity date of the deposit</strong>. The date picker defaults to one year ahead."),
          ol([
            "Open <strong>Add Asset</strong>.",
            "Choose <strong>Add cash savings</strong>.",
            "Enter <strong>Bank name</strong>.",
            "Pick <strong>Current</strong>, <strong>Savings</strong>, or <strong>Fixed Deposit</strong>.",
            "Enter <strong>Balance amount</strong> and the currency.",
            "If you chose <strong>Fixed Deposit</strong>, enter <strong>Interest rate (%)</strong> and <strong>Maturity date of the deposit</strong>.",
            "Click <strong>Next</strong>, review, and confirm.",
          ]),
          figure(
            "/images/add-cash.png",
            "Add Cash form with account type Fixed Deposit, showing interest rate and maturity date fields.",
            "Add Cash, with Fixed Deposit selected, on the Get Started step. The picture is the English form; Arabic create screens were not captured. Do not treat the sample date as your deposit.",
          ),
          note("<p>“Connect your bank account” on the cash card is marked <strong>Soon</strong>. Use manual entry until that option is available. The bank tab under Linked Accounts is also disabled and marked Soon.</p>"),
        ],
      },
      {
        id: "stocks",
        title: "Stocks",
        blocks: [
          p("On Starter you can track 5 US stocks. Saudi Arabia, Qatar, and UAE (ADX) need Investor or Whale. UAE (DFM) and Egypt are marked Coming soon. See <a href=\"{{pricing}}\">Plans and pricing</a>."),
          p("Fields: <strong>Select country</strong> (Egypt — Coming soon; United States; Saudi Arabia; Qatar; UAE (ADX); UAE (DFM) — Coming soon). <strong>Stock symbol</strong> is a search and stays disabled until a country is chosen. Then <strong>Operation type</strong> (<strong>Buy</strong> / <strong>Sell</strong>), <strong>Date of transaction</strong> (defaults to today), <strong>Number of shares</strong>, <strong>Cost per share</strong> (a live market price is suggested) plus currency, and an optional <strong>Broker fee</strong> plus currency."),
          ol([
            "Choose the country.",
            "Search for the stock symbol.",
            "Choose <strong>Buy</strong> or <strong>Sell</strong>.",
            "Set the date.",
            "Enter the number of shares.",
            "Enter the cost per share. You can keep the suggested live price or replace it.",
            "Enter a broker fee if you have one. It is optional.",
            "Click <strong>Next</strong>, review, and confirm.",
          ]),
          note("<p>The stocks form talks about connecting your brokerage. The connection that was documented lives in <a href=\"{{linking}}\">Settings → Linked Accounts</a>, not on this form.</p>"),
        ],
      },
      {
        id: "crypto",
        title: "Crypto",
        blocks: [
          p("Crypto requires Investor or Whale. Fields follow the stock trade: <strong>Crypto symbol</strong>, <strong>Operation type</strong> Buy or Sell, <strong>Date</strong>, <strong>Quantity</strong>, <strong>Purchase price</strong> (live market price) plus currency, and <strong>Broker fee</strong> plus currency."),
          ol([
            "Open <strong>Add Asset</strong> and choose <strong>Add crypto</strong>.",
            "Enter the symbol, Buy or Sell, the date, and the quantity.",
            "Enter the purchase price and, if needed, a broker fee.",
            "Click <strong>Next</strong>, review, and confirm.",
          ]),
          p("To sync Binance or Binance.US instead of typing trades, use <a href=\"{{linking}}\">Linked Accounts</a>. That sync does not import history from before you connect."),
        ],
      },
      {
        id: "real-estate",
        title: "Real estate",
        blocks: [
          p("Real estate is manual only. Rent figures feed passive income. Fields, in order:"),
          ul([
            "<strong>Country</strong>: Egypt, Qatar, Saudi Arabia, UAE, or US.",
            "<strong>City</strong>, <strong>District</strong>, and <strong>Location</strong>.",
            "<strong>Property type</strong>: Apartment, Commercial, Land, or Villa.",
            "<strong>Area</strong> with unit <strong>Sq. M</strong> or <strong>Sq. Ft</strong>.",
            "<strong>Name</strong>.",
            "<strong>Operation type</strong>: Buy or Sell. For a sell, the date label becomes <strong>Date of selling</strong>.",
            "<strong>Date</strong>.",
            "<strong>Cost including closing fees</strong> and currency. For a sell, this field is <strong>Selling price</strong>.",
          ]),
          ol([
            "Open <strong>Add Asset</strong> and choose <strong>Add real estate</strong>.",
            "Fill the fields above.",
            "Click <strong>Next</strong>, review, and confirm.",
          ]),
        ],
      },
      {
        id: "metals",
        title: "Precious metals",
        blocks: [
          p("Precious metals are manual only, and they need Investor or Whale. Fields:"),
          ul([
            "<strong>Operation type</strong>: Buy or Sell.",
            "<strong>Precious metal type</strong>: Gold or Silver.",
            "<strong>Date</strong>.",
            "<strong>Carat</strong>: 24K, 23K, 22K, 21.6K, 21K, 18K, 16K, 14K, 12K, 10K, 9K, 8K, or 6K.",
            "<strong>Weight</strong> in grams, ounces, or kg. The hint says it can be fractional.",
            "<strong>Purchase price per gram</strong>, prefilled with the live price, plus currency.",
            "<strong>Total price (including manufacturing fees)</strong> plus currency.",
          ]),
          ol([
            "Open <strong>Add Asset</strong> and choose <strong>Add precious metals</strong>.",
            "Choose Buy or Sell, then Gold or Silver, the date, and the carat.",
            "Enter the weight. A fraction is allowed.",
            "Check the price per gram and enter the total price, including manufacturing fees.",
            "Click <strong>Next</strong>, review, and confirm.",
          ]),
          figure(
            "/images/add-metals.png",
            "Add Precious Metals form on the Asset Details step, with operation type, metal, carat, weight, price per gram, and total price.",
            "Add Precious Metals on the Asset Details step. Any price already filled in is the live market suggestion, not a saved holding. Arabic create screens were not captured.",
          ),
        ],
      },
      {
        id: "csv",
        title: "CSV bulk upload",
        blocks: [
          p("<strong>Import from CSV</strong> opens <strong>Bulk Import Assets</strong>. It needs Investor or Whale. The maximum is 50 rows in one upload."),
          ol([
            "Download the template for your asset type.",
            "Fill in that template.",
            "Select the same asset type and upload the file.",
            "Review any validation errors, then upload.",
          ]),
          p("On the page, the type buttons are <strong>Stocks</strong>, <strong>Crypto</strong>, <strong>Cash (Bank)</strong>, <strong>Precious Metals</strong>, and <strong>Real Estate</strong>. Also use <strong>Download Template</strong>, the <strong>Select Asset Type</strong> dropdown, <strong>Choose File</strong>, <strong>Validate</strong>, and <strong>Upload</strong>. <strong>Upload</strong> stays disabled until a file is chosen. A link goes back to the Dashboard."),
        ],
      },
    ],
  },
  {
    slug: "linking",
    nav: "Link a broker",
    kicker: "Auto-sync",
    title: "Link a broker or exchange",
    description: "Connect or revoke IBKR, Alpaca, Binance, and Binance.US from Settings → Linked Accounts. Access is read-only.",
    lede: "Broker auto-sync is a Whale feature. It lives in Settings → Linked Accounts (الحسابات المرتبطة), not in the Add Stocks form.",
    appPath: "/settings?section=linked-accounts",
    sections: [
      {
        id: "where",
        title: "Open Linked Accounts",
        blocks: [
          ol([
            "Open the account menu, then <strong>Settings</strong>.",
            "Choose <strong>Linked Accounts</strong>.",
            "You land on Settings with the linked-accounts section selected.",
          ]),
          p("Three tabs: <strong>Brokerage account</strong>, <strong>Crypto wallet</strong>, and <strong>Bank account</strong>. The bank tab is marked <strong>Soon</strong> and is disabled."),
        ],
      },
      {
        id: "before",
        title: "Before you connect",
        blocks: [
          p("Each tab starts with <strong>Before you connect</strong>. Read it, then click <strong>I understand, continue</strong>. The notice covers three points:"),
          ul([
            "Data safety.",
            "<strong>Read-only</strong> access. Linking does not give the provider permission to move money.",
            "Automatic sync includes only transactions from the moment linking finishes. Older history is not imported. Enter older trades manually with <a href=\"{{add-asset}}\">Add Asset</a>.",
          ]),
        ],
      },
      {
        id: "brokers",
        title: "IBKR and Alpaca",
        blocks: [
          p("The brokerage tab lists <strong>Interactive Brokers (IBKR)</strong> and <strong>Alpaca</strong>. Each card says the scope is <strong>All portfolios</strong> and <strong>New transactions after you connect (synced automatically)</strong>."),
          ul([
            "IBKR: updates may appear after up to 24 hours.",
            "A connected card shows <strong>Active</strong> and <strong>Revoke access</strong>.",
            "A card that is not connected shows <strong>Connect</strong>.",
          ]),
        ],
      },
      {
        id: "exchanges",
        title: "Binance and Binance.US",
        blocks: [
          p("The crypto tab lists two exchanges."),
          ul([
            "<strong>Binance</strong> — spot trades and Convert orders in USDT or USDC, usually within about 30 minutes. Other quote coins, such as FDUSD, are not imported. The card can show “Sync delayed. Nothing has synced yet.”",
            "<strong>Binance.US</strong> — spot trades in USD, USDT, or USDC, usually within about 30 minutes. Convert orders are not imported.",
          ]),
          p("Connected cards show <strong>Active</strong> and <strong>Revoke access</strong>. Others show <strong>Connect</strong>."),
        ],
      },
      {
        id: "connect",
        title: "Connect or revoke",
        blocks: [
          ol([
            "Open <strong>Settings</strong> → <strong>Linked Accounts</strong>.",
            "Pick <strong>Brokerage account</strong> or <strong>Crypto wallet</strong>.",
            "Read the notice and click <strong>I understand, continue</strong>.",
            "Click <strong>Connect</strong> on IBKR, Alpaca, Binance, or Binance.US.",
            "Finish on the provider’s own screen. Access stays read-only. Those provider screens were not opened for this guide, so follow the provider’s steps rather than a copy of them here.",
            "After linking, new transactions sync on their own. IBKR can take up to 24 hours. Binance and Binance.US are usually within about 30 minutes, for the pairs listed above.",
          ]),
          p("<strong>Revoke access</strong> disconnects that provider. Enter anything that happened before the link by hand."),
        ],
      },
    ],
  },
  {
    slug: "settings",
    nav: "Settings",
    kicker: "Account",
    title: "Settings",
    description: "Personal details, finances, risk, wealth score, plans and billing, invites, linked accounts, and deleting the account.",
    lede: "Settings (الإعدادات) open from the account menu: My Account → Settings. A left menu lists every section, and Back to Dashboard returns you to the portfolio. Privacy Policy and Terms & Conditions open outside the app.",
    appPath: "/settings?section=personal-details",
    sections: [
      {
        id: "menu",
        title: "Sections",
        blocks: [
          ul([
            "<strong>Personal Details</strong> — البيانات الشخصية",
            "<strong>Personal Finances</strong> — المالية الشخصية",
            "<strong>Risk Assessment</strong> — تقييم المخاطر",
            "<strong>Wealth Score</strong> — مؤشر الثروة",
            "<strong>Plans &amp; Billing</strong> — الخطط والفوترة",
            "<strong>Invite friends</strong> — ادعُ أصدقاءك",
            "<strong>Linked Accounts</strong> — الحسابات المرتبطة",
            "<strong>Login &amp; Security</strong> — تسجيل الدخول والأمان",
          ]),
          p("<strong>Sign Out</strong> is on the account menu, next to Settings."),
        ],
      },
      {
        id: "personal-details",
        title: "Personal Details",
        blocks: [
          p("You can view <strong>Full name</strong>, <strong>Username</strong>, <strong>Country of residence</strong>, <strong>Date of birth</strong>, <strong>Citizen of</strong>, <strong>Default account currency</strong>, and <strong>About you</strong>."),
          ol([
            "Open <strong>Personal Details</strong>.",
            "Click <strong>Edit</strong>. The same fields become a form.",
            "Change what you need, then <strong>Save changes</strong>. <strong>Cancel</strong> leaves the saved values as they were.",
          ]),
        ],
      },
      {
        id: "finances",
        title: "Personal Finances",
        blocks: [
          p("These amounts feed <a href=\"{{financial-overview}}\">Financial Overview</a>."),
          ul([
            "<strong>Income/Salary</strong> — editable. This is the Salary line on Financial Overview.",
            "<strong>Total debt</strong> — read-only. The note says “Managed via Financial Overview.”",
            "<strong>Total monthly debt payments</strong> — read-only.",
            "<strong>Total monthly expenses</strong> — editable. This is the expenses figure on Financial Overview.",
            "<strong>Debt-Income Ratio</strong>, with the text “Your debt-to-income ratio shows how much of your income you use to pay off debt.”",
          ]),
          ol([
            "Click <strong>Edit</strong>.",
            "Update salary or monthly expenses.",
            "Click <strong>Save changes</strong> or <strong>Cancel</strong>.",
          ]),
        ],
      },
      {
        id: "risk",
        title: "Risk Assessment",
        blocks: [
          p("The page shows a status, your current risk level, the date it was last completed, and <strong>Retake assessment</strong>. The questionnaire pages were not documented, so this guide stops at that button."),
        ],
      },
      {
        id: "wealth",
        title: "Wealth Score",
        blocks: [
          p("The page shows a status, the current score out of 200, when it was last completed, and <strong>Retake questionnaire</strong>. The questionnaire itself was not documented."),
        ],
      },
      {
        id: "billing",
        title: "Plans and billing",
        blocks: [
          p("This section can take several seconds to load. It shows the current plan name, billing period, price, next payment date, and the features on that plan."),
          p("The billing history table columns are <strong>Plan</strong>, <strong>Method</strong>, <strong>Date</strong>, <strong>Amount</strong>, <strong>Invoice</strong> (a <strong>View</strong> link), <strong>Status</strong>, and <strong>Cancel reason</strong>."),
          p("<strong>Cancel plan</strong> is on this page. The cancellation flow was not opened. Read the prompts on screen before you confirm; this guide does not describe them. Plan names and prices are on <a href=\"{{pricing}}\">Plans and pricing</a>."),
        ],
      },
      {
        id: "referrals",
        title: "Invite friends",
        blocks: [
          p("You get a personal invite link with <strong>Copy</strong>, plus a code. The offer shown is that you both get one month free when a friend starts a paid plan."),
          ul([
            "A <strong>How it works</strong> list of three steps. The step text was not copied into this guide; read it on the page.",
            "<strong>Good to know</strong> notes.",
            "A progress counter, “Friends who subscribed,” out of 12.",
            "A table of invites: <strong>Friend</strong>, <strong>Joined</strong>, and <strong>Status</strong>.",
          ]),
        ],
      },
      {
        id: "linked",
        title: "Linked Accounts",
        blocks: [
          p("This is where IBKR, Alpaca, Binance, and Binance.US connect. The steps, the read-only notice, and <strong>Revoke access</strong> are on <a href=\"{{linking}}\">Link a broker or exchange</a>."),
        ],
      },
      {
        id: "security",
        title: "Login and security",
        blocks: [
          p("<strong>Login &amp; Security</strong> shows how you sign in: <strong>Social login</strong> (the linked login email), <strong>Backup email</strong>, and <strong>Phone number</strong>. Sign-in itself is Google only."),
          note("<p><strong>Delete Account</strong> is on this page. It was not used while the app was reviewed, because it is destructive. The confirmation steps were not documented. If you use it, read every prompt the app shows. Deleting the account is not something you can practice safely from this guide.</p>", "warn"),
        ],
      },
    ],
  },
  {
    slug: "pricing",
    nav: "Plans & pricing",
    kicker: "Plans",
    title: "Plans and pricing",
    description: "Compare Starter, Investor, and Whale, and switch between monthly and yearly prices.",
    lede: "Pricing (الأسعار) is headed “Pricing Plans – Choose the plan that fits your needs.” The three plans are Starter, Investor, and Whale.",
    appPath: "/pricing",
    sections: [
      {
        id: "plans",
        title: "Starter, Investor, and Whale",
        blocks: [
          ul([
            "<strong>Starter</strong> — Free, labeled <strong>Free forever</strong>. History is limited to 12 months.",
            "<strong>Investor</strong> — marked <strong>MOST POPULAR</strong>. Monthly price AED 99. Yearly price AED 999.",
            "<strong>Whale</strong> — monthly price AED 299. The yearly Whale price is shown on the card when Yearly is selected; it was not copied here.",
          ]),
          p("The button on a card depends on the plan you already have. It can read <strong>Choose Plan</strong>, <strong>Upgrade</strong>, <strong>Downgrade</strong>, or <strong>Current Plan</strong>. <strong>Current Plan</strong> is disabled on the plan you are on. Choosing a paid plan starts billing. The payment screen was not opened for this guide."),
          p("At the bottom of the page: “Ready to get started?” and <strong>Get Started</strong>."),
        ],
      },
      {
        id: "billing-period",
        title: "Monthly or yearly",
        blocks: [
          ol([
            "Open <strong>Pricing</strong>.",
            "Use the <strong>Monthly / Yearly (2 months free)</strong> toggle.",
            "The toggle only changes the prices on the cards. It does not purchase a plan by itself.",
          ]),
        ],
      },
      {
        id: "comparison",
        title: "What each plan includes",
        blocks: [
          table(
            ["", "Starter", "Investor", "Whale"],
            [
              ["Cash, real estate, and stocks", "Yes", "Yes", "Yes"],
              ["US stocks", "5 stocks", "Yes", "Yes"],
              ["Saudi Arabia, Qatar, UAE (ADX)", "No", "Yes", "Yes"],
              ["UAE (DFM) and Egypt", "Coming soon", "Coming soon", "Coming soon"],
              ["Precious metals, including gold and silver", "No", "Yes", "Yes"],
              ["Crypto", "No", "Yes", "Yes"],
              ["CSV import", "No", "Yes", "Yes"],
              ["Minimum portfolio", "—", "—", "USD 100,000"],
              ["Cash interest and real-estate rentals", "Yes", "Yes", "Yes"],
              ["US stock dividends", "Yes", "Yes", "Yes"],
              ["Saudi and Qatari stock dividends", "No", "Yes", "Yes"],
              ["ADX, DFM, and Egypt dividends", "Coming soon", "Coming soon", "Coming soon"],
              ["Budget plan, portfolio plan, and a 30-minute portfolio review", "20% discount", "50% discount", "70% discount"],
              ["Connect a bank, broker, or crypto wallet", "No", "No", "Yes"],
              ["Zakat calculator", "No", "No", "Yes"],
              ["AI Advisor chat, peer benchmarking, custom alerts", "—", "—", "Coming soon"],
              ["History", "12 months", "Unlimited", "Unlimited"],
              ["Monthly report", "No", "No", "Yes"],
              ["Quarterly report", "No", "Yes", "Yes"],
              ["Yearly report", "Yes", "Yes", "Yes"],
              ["Phone support", "No", "No", "Yes"],
              ["WhatsApp", "No", "Within 24 hours", "Priority"],
              ["Email", "Yes", "Yes", "Yes"],
            ],
            "Comparison from the Pricing page",
          ),
          note("<p>Connecting a bank is listed for Whale, but in the app the bank connection is still marked <strong>Soon</strong> and cannot be used yet. Broker and exchange linking is the Whale flow described under <a href=\"{{linking}}\">Link a broker</a>.</p>"),
        ],
      },
    ],
  },
  {
    slug: "contact",
    nav: "Contact",
    kicker: "Support",
    title: "Contact us",
    description: "Send RAFAAH.ai a message from Contact Us. Replies are typically within 24 hours, in English or Arabic.",
    lede: "Contact Us (تواصل معنا) is the in-app way to reach support. You can also start from the Contact link in the top navigation.",
    appPath: "/contact",
    sections: [
      {
        id: "support",
        title: "What to expect",
        blocks: [
          p("The left panel is titled “SUPPORT – We're here to help you.” It lists:"),
          ul([
            "Response time: <strong>Within 24 hours</strong>.",
            "Languages: <strong>English &amp; العربية</strong>.",
            "Follow icons for X (Twitter), LinkedIn, and Facebook. This guide does not add addresses for those icons.",
          ]),
          p("A line under the form repeats “We typically respond within 24 hours.”"),
        ],
      },
      {
        id: "message",
        title: "Send a message",
        blocks: [
          p("The form is <strong>Send us a message</strong>. Fields: <strong>Full Name</strong>, <strong>Email Address</strong>, <strong>Subject (optional)</strong>, and <strong>Message</strong>. Name and email may already show the details on your account. The button is <strong>Send Message</strong> (<strong>إرسال الرسالة</strong>)."),
          ol([
            "Open <strong>Contact Us</strong>.",
            "Check the name and email. Change them if the form lets you and they are not the address you want used.",
            "Add a <strong>Subject</strong> if it helps. It is optional.",
            "Type the message. Name the screen and the button you used, for example Dashboard → Monthly Report.",
            "Click <strong>Send Message</strong>.",
          ]),
          note("<p>You do not need to paste account numbers or a full export of your holdings. Describe the page and the label you see.</p>"),
        ],
      },
    ],
  },
  {
    slug: "faq",
    nav: "FAQ",
    kicker: "Troubleshooting",
    title: "FAQ and troubleshooting",
    description: "Why portfolio value and the chart differ, why profit skips cash and real estate, and where broker linking actually lives.",
    lede: "These are the points that most often look like a bug. Each answer matches the way the app calculates or labels the screen.",
    appPath: "",
    sections: [
      {
        id: "value-vs-chart",
        title: "Why is portfolio value different from the chart?",
        blocks: [
          p("<strong>Portfolio value</strong> includes every class, cash and real estate included. The chart’s <strong>Current value</strong> is the portfolio evolution, and cash and real estate are left out of that series. The two numbers are not meant to match."),
          p("The chart note says cash and real estate assets are not included in the portfolio evolution."),
        ],
      },
      {
        id: "total-profit",
        title: "Why does total profit skip cash and real estate?",
        blocks: [
          p("The footnote under the cards says: “Cash and real estate assets are not included in the total profit.” Total profit is calculated since inception, for the classes that have a profit figure."),
          p("The same exclusion applies to <strong>Profit &amp; loss this month</strong> inside the Monthly Report. Its info icon states that cash and real estate are excluded."),
        ],
      },
      {
        id: "gain-zero",
        title: "Why is Gain 0.00% for cash and real estate?",
        blocks: [
          p("On the Dashboard portfolio table, <strong>Gain</strong> for Cash and for Real Estate stays at 0.00%. That follows the rule above: those classes are not part of total profit."),
        ],
      },
      {
        id: "dividends",
        title: "Why does dividend income look out of date?",
        blocks: [
          p("Dividend passive income uses the last ex-dividend announcement, not a live broker feed. The footnote includes a last-update month. Until that date moves, the dividend portion of <strong>Passive income</strong> stays on the last announcement."),
          p("Real-estate passive income uses the rent values you entered. Fixed-deposit passive income uses the interest rate and the deposit amount until the maturity date."),
        ],
      },
      {
        id: "zakat",
        title: "Where is zakat, and is the amount final?",
        blocks: [
          p("The <strong>Zakat</strong> banner is on the Dashboard and on Add Asset. <strong>Show Zakat details</strong> expands it inline. There is no separate popup. <strong>View full breakdown</strong> adds cash, gold and silver, and deductible debts."),
          p("The banner says the result is an estimate and that you should confirm it with a qualified scholar. The calculator is included on Whale."),
        ],
      },
      {
        id: "where-brokers",
        title: "The stocks form says to connect a brokerage. Where is that?",
        blocks: [
          p("The Add Stocks card talks about connecting a broker, but the connection flow is <strong>Settings → Linked Accounts</strong>. Open the account menu, then Settings, then Linked Accounts. Pick IBKR or Alpaca on the brokerage tab, or Binance or Binance.US on the crypto tab."),
          p("Linking is a Whale feature, and access is read-only. Steps are on <a href=\"{{linking}}\">Link a broker or exchange</a>."),
        ],
      },
      {
        id: "history-sync",
        title: "Why are my old trades missing after I connect?",
        blocks: [
          p("Sync starts when linking finishes. Transactions from before that moment are not imported. Add older trades manually. IBKR updates may take up to 24 hours. A Binance card can say “Sync delayed. Nothing has synced yet.” while it is waiting."),
        ],
      },
      {
        id: "binance",
        title: "Why was a Binance trade skipped?",
        blocks: [
          ul([
            "Binance imports spot trades and Convert orders quoted in USDT or USDC. Other quote coins, such as FDUSD, are not imported.",
            "Binance.US imports spot trades in USD, USDT, or USDC. Convert orders on Binance.US are not imported.",
          ]),
          p("Trades outside those rules have to be entered with <a href=\"{{add-asset}}#crypto\">Add crypto</a>."),
        ],
      },
      {
        id: "bank",
        title: "Why can’t I connect a bank?",
        blocks: [
          p("On Add Cash, “Connect your bank account” is marked <strong>Soon</strong>. In Linked Accounts the <strong>Bank account</strong> tab is disabled and also marked Soon. Add the balance manually. Pricing lists bank connection as a Whale feature, but the control is not available yet."),
        ],
      },
      {
        id: "edit-delete",
        title: "Why does edit open a whole page?",
        blocks: [
          p("The pencil on a transaction opens a full-page wizard, the same Get Started → Asset Details → Review path as adding an asset, with the fields filled in. <strong>Delete Asset</strong> is at the top of that page. It is not a small dialog. Debt edit is different: <strong>Edit Debt</strong> on Financial Overview is a dialog."),
        ],
      },
      {
        id: "debt-settings",
        title: "Why can’t I edit total debt in Settings?",
        blocks: [
          p("<strong>Total debt</strong> and <strong>Total monthly debt payments</strong> in Personal Finances are read-only. The label says they are managed via Financial Overview. Use <strong>Add Debt</strong>, the pencil, or the trash icon there. Salary and monthly expenses are the fields you edit in Settings."),
        ],
      },
      {
        id: "plans",
        title: "Which plan do I need?",
        blocks: [
          ul([
            "More than 5 US stocks, or a Saudi, Qatari, or ADX listing: Investor or Whale.",
            "Crypto, precious metals, or CSV import: Investor or Whale.",
            "Zakat calculator, Monthly Report, or broker and exchange sync: Whale.",
            "UAE (DFM) and Egypt: marked Coming soon on every plan.",
            "History older than 12 months: Starter keeps 12 months. Investor and Whale keep unlimited history.",
          ]),
          p("Prices and the full table are on <a href=\"{{pricing}}\">Plans and pricing</a>."),
        ],
      },
      {
        id: "cash-chart",
        title: "Why is there no chart on Cash or Real Estate?",
        blocks: [
          p("Those classes are outside the portfolio evolution. The page shows <strong>No Asset Data</strong> and the sentence “Your asset evolution will appear here once you start adding assets.” Stocks, crypto, and metals are the classes with an Evolution chart."),
        ],
      },
      {
        id: "fixed-deposits",
        title: "Where do I add a fixed deposit?",
        blocks: [
          p("Use <strong>Add cash savings</strong>, then set <strong>Account type</strong> to <strong>Fixed Deposit</strong>. Enter the interest rate and the maturity date. There is no separate fixed-deposit card. The steps are on <a href=\"{{add-asset}}#cash\">Cash and fixed deposits</a>."),
        ],
      },
    ],
  },
];
