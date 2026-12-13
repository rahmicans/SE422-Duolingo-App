# Homework 2

> Kaynak: SE 422 – Homework 2 (Moodle, PDF, Aralık 2026). Metin PDF'ten aktarıldı; uygulamadaki "Ödev 2 – Kavramlar" bölümü (Bölüm 24) bu görevlerin kavramlarını farklı verilerle çalıştırır, çözümü vermez.

<!-- Task: A -->
## Task A: Cleaning and Analyzing Dirty Order Data

**Scenario.** You are a Data Analyst for an online electronics store. You have received a raw dataset of recent orders, but the data is "dirty": it contains duplicate entries, missing values, and inconsistent formatting in the text columns. Your goal is to clean the dataset and then analyze it to identify the best-performing product categories.

| OrderID | Product_Category | Region | Sales_Amount | Return_Status |
|---|---|---|---|---|
| 101 | Electronics | North | 200.0 | No |
| 102 | Clothing | South | 50.0 | NaN |
| 103 | electronics | North | NaN | Yes |
| 101 | Electronics | North | 200.0 | No |
| 104 | Home & Garden | East | 150.0 | No |
| 105 | CLOTHING | South | 60.0 | No |
| 106 | Electronics | West | 300.0 | NaN |

1. **Setup:** Create the DataFrame with the raw data provided above.
2. **Handle Duplicates:** The system glitched and recorded OrderID 101 twice. Remove the duplicate rows.
3. **Imputation:**
   - For missing `Sales_Amount`, fill them with the mean (average) value of the existing sales.
   - For missing `Return_Status`, assume the item was not returned and fill with "No".
4. **Fix Inconsistencies:** The `Product_Category` column has messy capitalization (e.g., "Electronics", "electronics", "CLOTHING"). Standardize this column so all categories are Title Case (e.g., "Electronics", "Clothing").
5. **Filtering:** We only want to analyze successful sales. Filter the data to keep only rows where `Return_Status` is "No".
6. **Grouping & Aggregation:** Group the cleaned data by `Product_Category` and calculate:
   - the Total Sales Amount per category;
   - the Count of orders per category.
7. **Sorting:** Sort the final result by Total Sales in descending order (highest sales first).

<!-- Task: B -->
## Task B: Linear Algebra for a Fruit Shop

**Scenario.** You are analyzing sales data for a small fruit shop. You have two datasets:

1. **Unit Prices:** a vector containing the price of each fruit.
2. **Sales Log:** a matrix where rows represent different fruits and columns represent days of the week (Monday and Tuesday).

You need to use linear algebra operations to calculate total revenue and solve a system of equations to find missing prices.

**Vector P (prices per unit):** Apple $2, Banana $1, Cherry $5.

**Matrix S (items sold)** — rows: Apple, Banana, Cherry; columns: Monday, Tuesday:

| Fruit | Monday Sales | Tuesday Sales |
|---|---|---|
| Apple | 10 | 15 |
| Banana | 20 | 5 |
| Cherry | 2 | 5 |

1. **Create the Data:** Create a Pandas Series for the Prices (P) and a Pandas DataFrame for the Sales Log (S).
2. **Transpose:** Currently, your Sales Log has fruits as rows. Transpose Matrix S so that Days are the rows and Fruits are the columns. Call this `S_transposed`.
3. **Matrix Multiplication:** Calculate the Total Revenue for each day by multiplying the Transposed Sales Matrix (`S_transposed`) by the Price Vector (P).
   - Hint: the math is (Days × Fruits) · (Fruits × Price) = (Days × Revenue).
4. **Vector Addition:** You realize you forgot to add a flat Delivery Fee of $5 to each day's total revenue. Add this scalar (or vector) to your revenue result.
5. Later, you find a receipt for two "Mystery Baskets" sold on Wednesday and Thursday, but the item prices are missing.
   - Basket 1: 2 Apples and 1 Banana cost $5.
   - Basket 2: 1 Apple and 3 Bananas cost $10.
   - **Task:** Represent this as a system A · x = B, calculate the inverse of A (A⁻¹), and use it to solve for x (the prices of Apples and Bananas, A⁻¹ · B).

<!-- Task: C -->
## Task C: Loop vs. Vectorization

You are a Data Engineer at a high-frequency trading firm. You have just received a dataset containing 10 million trade transaction values. Your boss wants to know the total of all trades.

- Intern A wrote a Python `for` loop to calculate the sum.
- Intern B used NumPy/Pandas vectorization.

Your job is to run both methods, measure exactly how long each takes, and calculate the speedup from vectorization.

1. **Generate the Data:** Create a NumPy array (or Pandas Series) containing 10,000,000 random numbers representing trade values.
2. **The "Slow" Way (For Loop):** Write a function that iterates through the array one by one using a standard Python `for` loop and adds the numbers to a total variable. Measure how many seconds this takes.
3. **The "Fast" Way (Vectorization):** Use the built-in `.sum()` method (which uses vectorization). Measure how many seconds this takes.
4. **The Showdown:** Calculate the Speedup Factor using the formula: **Speedup = Time_Loop / Time_Vector**.
