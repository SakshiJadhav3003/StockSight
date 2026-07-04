from app.models.stock import Stock

def save_stock(db, stock_data):

    existing_stock = (
        db.query(Stock)
        .filter(Stock.symbol == stock_data["symbol"])
        .first()
    )

    if existing_stock:
        return existing_stock

    stock = Stock(
        symbol=stock_data["symbol"],
        open_price=stock_data["open_price"],
        high_price=stock_data["high_price"],
        low_price=stock_data["low_price"],
        close_price=stock_data["close_price"],
        volume=stock_data["volume"]
    )

    db.add(stock)
    db.commit()
    db.refresh(stock)

    return stock