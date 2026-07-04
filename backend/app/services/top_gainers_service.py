import yfinance as yf

def get_top_gainers():

    symbols = [
        "AAPL",
        "MSFT",
        "NVDA",
        "AMZN",
        "META",
        "TSLA",
        "GOOGL",
        "NFLX",
        "AMD",
        "IBM"
    ]

    gainers = []

    for symbol in symbols:
        try:
            stock = yf.Ticker(symbol)

            history = stock.history(period="2d")

            print(symbol)
            print(history)

            if len(history) >= 2:

                previous_close = history["Close"].iloc[-2]
                current_close = history["Close"].iloc[-1]

                change = (
                    (current_close - previous_close)
                    / previous_close
                ) * 100

                gainers.append({
                    "symbol": symbol,
                    "price": round(current_close, 2),
                    "change": round(change, 2)
                })

        except Exception:
            pass

    gainers.sort(
        key=lambda x: x["change"],
        reverse=True
    )

    return gainers[:5]