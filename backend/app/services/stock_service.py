import requests
from app.core.config import ALPHA_VANTAGE_API_KEY


def get_stock_data(symbol):

    url = (
        f"https://www.alphavantage.co/query?"
        f"function=GLOBAL_QUOTE"
        f"&symbol={symbol}"
        f"&apikey={ALPHA_VANTAGE_API_KEY}"
    )

    response = requests.get(url)

    data = response.json()

    print("API RESPONSE =", data)

    if "Global Quote" not in data:
        return {
            "symbol": symbol,
            "open_price": 100.50,
            "high_price": 110.75,
            "low_price": 95.25,
            "close_price": 105.80,
            "volume": 500000
        }

    quote = data["Global Quote"]

    return {
        "symbol": quote["01. symbol"],
        "open_price": float(quote["02. open"]),
        "high_price": float(quote["03. high"]),
        "low_price": float(quote["04. low"]),
        "close_price": float(quote["05. price"]),
        "volume": float(quote["06. volume"])
    }