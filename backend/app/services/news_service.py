import feedparser


def get_stock_news(symbol):

    url = f"https://feeds.finance.yahoo.com/rss/2.0/headline?s={symbol}&region=US&lang=en-US"

    feed = feedparser.parse(url)

    news = []

    for entry in feed.entries[:5]:

        news.append({
            "title": entry.title,
            "link": entry.link,
            "published": entry.published
        })

    return news