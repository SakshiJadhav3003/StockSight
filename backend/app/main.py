from fastapi.middleware.cors import CORSMiddleware

from fastapi import FastAPI

from app.database.db import SessionLocal

from fastapi import Depends
from sqlalchemy.orm import Session

from app.database.db import get_db
from app.database.crud import save_stock

from app.core.config import ALPHA_VANTAGE_API_KEY

print("API KEY:", ALPHA_VANTAGE_API_KEY)

from app.database.db import engine
from app.database.db import Base

from app.models.stock import Stock

from app.services.stock_service import get_stock_data
from app.services.market_service import (
    get_stock_chart,
    get_company_details
)
from app.services.news_service import get_stock_news
from app.services.top_gainers_service import get_top_gainers

print("Stock model imported successfully")
print(Base.metadata.tables.keys())

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="StockSight API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "message": "StockSight API Running Successfully"
    }

    from app.services.stock_service import get_stock_data


@app.get("/stock/{symbol}")
def stock(symbol: str):

    data = get_stock_data(symbol)

    return data

@app.post("/save-stock/{symbol}")
def save_stock_data(
    symbol: str,
    db: Session = Depends(get_db)
):

    data = get_stock_data(symbol)

    stock = save_stock(db, data)

    return {
        "message": "Stock Saved Successfully",
        "symbol": stock.symbol
    }
@app.get("/stats")
def get_stats():

    db = SessionLocal()

    watchlist_count = db.query(Stock).count()

    db.close()

    return {
        "total_stocks": 11350,
        "watchlist_count": watchlist_count
    }

@app.get("/stocks")
def get_all_stocks():

    db = SessionLocal()

    stocks = db.query(Stock).all()

    result = []

    for stock in stocks:
        result.append({
            "id": stock.id,
            "symbol": stock.symbol,
            "open_price": stock.open_price,
            "high_price": stock.high_price,
            "low_price": stock.low_price,
            "close_price": stock.close_price,
            "volume": stock.volume
        })

    db.close()

    return result

@app.get("/top-gainers")
def top_gainers():

    data = get_top_gainers()

    return data

@app.get("/chart/{symbol}")
def stock_chart(symbol: str):

    data = get_stock_chart(symbol)

    return data

@app.get("/news/{symbol}")
def stock_news(symbol: str):

    news = get_stock_news(symbol)

    return news

@app.get("/company/{symbol}")
def company_details(symbol: str):

    data = get_company_details(symbol)

    return data

@app.delete("/delete-stock/{stock_id}")
def delete_stock(stock_id: int):

    db = SessionLocal()

    stock = db.query(Stock).filter(Stock.id == stock_id).first()

    if stock:
        db.delete(stock)
        db.commit()

    db.close()

    return {
        "message": "Stock Deleted Successfully"
    }

@app.get("/dashboard/stats")
def get_dashboard_stats():
    db = SessionLocal()
    # 1. डेटाबेस से लाइव वॉचलिस्ट का काउंट (ये बिल्कुल रियल है)
    watchlist_count = db.query(Stock).count() 
    db.close()
    
    # 2. लाइव मार्केट के टोटल लिस्टेड स्टॉक्स (जो लगभग फिक्स होते हैं)
    total_market_stocks = 5814  # NYSE + NASDAQ का करंट एप्रोक्स काउंट
    
    return {
        "watchlist_count": watchlist_count,
        "total_stocks": total_market_stocks
    }

@app.get("/watchlist/count")
def get_watchlist_count():
    db = SessionLocal()
    # यह सीधे Stock टेबल के टोटल रिकॉर्ड्स काउंट करेगा
    count = db.query(Stock).count() 
    db.close()
    return {"total_stocks": count}