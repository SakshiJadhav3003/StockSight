import yfinance as yf


def get_stock_chart(symbol):

    stock = yf.Ticker(symbol)

    history = stock.history(period="7d")

    chart_data = []

    for index, row in history.iterrows():

        chart_data.append({
            "date": index.strftime("%d-%m"),
            "price": round(row["Close"], 2)
        })

    return chart_data

def get_company_details(symbol):

    stock = yf.Ticker(symbol)

    info = stock.info

    return {
        "company": info.get("longName", "N/A"),
        "sector": info.get("sector", "N/A"),
        "industry": info.get("industry", "N/A"),
        "market_cap": info.get("marketCap", "N/A"),
        "pe_ratio": info.get("trailingPE", "N/A"),
        "high_52": info.get("fiftyTwoWeekHigh", "N/A"),
        "low_52": info.get("fiftyTwoWeekLow", "N/A")
    }