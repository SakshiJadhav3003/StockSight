from pydantic import BaseModel


class StockResponse(BaseModel):

    symbol: str

    open_price: float

    high_price: float

    low_price: float

    close_price: float

    volume: float