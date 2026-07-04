import "../styles/Dashboard.css";
import { useState, useEffect } from "react";
import axios from "axios";
import { 
  TrendingUp, 
  Layers, 
  Star, 
  Search, 
  Trash2, 
  Newspaper, 
  BarChart3, 
  Activity 
} from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Dashboard() {
  const [symbol, setSymbol] = useState("");
  const [stockData, setStockData] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [topGainers, setTopGainers] = useState([]);
  const [stats, setStats] = useState({
    total_stocks: 0,
    watchlist_count: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [chartData, setChartData] = useState([]);
  const [news, setNews] = useState([]);

  const searchStock = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get(`http://127.0.0.1:8000/stock/${symbol}`);
      setStockData(response.data);
      setLoading(false);
      loadChart(symbol);
      loadNews(symbol);
    } catch (error) {
      setLoading(false);
      setError("❌ Stock Not Found. Please enter a valid stock symbol.");
    }
  };

  const saveStock = async () => {
    try {
      const response = await axios.post(`http://127.0.0.1:8000/save-stock/${stockData.symbol}`);
      alert(response.data.message);
      loadWatchlist();
    } catch (error) {
      alert("Failed to save stock");
    }
  };

  const deleteStock = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/delete-stock/${id}`);
      alert("Stock Deleted Successfully");
      loadWatchlist();
    } catch (error) {
      alert("Delete Failed");
    }
  };

  const loadWatchlist = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/stocks");
      setWatchlist(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const loadTopGainers = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/top-gainers");
      setTopGainers(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const loadStats = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/stats");
      setStats(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const loadChart = async (stockSymbol) => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/chart/${stockSymbol}`);
      setChartData(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const loadNews = async (stockSymbol) => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/news/${stockSymbol}`);
      setNews(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadWatchlist();
    loadTopGainers();
    loadStats();
  }, []);

  return (
    <div className="dashboard">
      {/* 1. Premium Center-Aligned Header */}
      <div className="header">
        <h1 className="brand-title">
          <Activity className="brand-icon" size={44} /> StockSight
        </h1>
        <p className="subtitle">Stock Market Analytics & Real-Time Insights Platform</p>
      </div>

      {/* 2. Premium Search Bar with Embedded Icon */}
      <div className="search-container">
        <div className="search-wrapper">
          <Search className="search-icon-inside" size={20} />
          <input
            type="text"
            placeholder="Search Stock Symbol (e.g., IBM, AAPL, MSFT...)"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
          />
        </div>
        <button onClick={searchStock} disabled={loading} className="premium-search-btn">
          {loading ? "Searching..." : "Search"}
        </button>
      </div>
      
      {loading && <p className="loading-text">🔍 Fetching market data...</p>}
      {error && <p className="error-text">{error}</p>}

      {/* 3. Premium Cards with Icons & Subtle Hover */}
      <div className="cards">
        <div className="card total-stocks-card">
          <div className="card-header-box">
            <h3>Total Stocks</h3>
            <Layers className="card-icon" size={22} />
          </div>
          <h2>{stats.total_stocks}</h2>
        </div>
        <div className="card gainers-card">
          <div className="card-header-box">
            <h3>Top Gainers</h3>
            <TrendingUp className="card-icon" size={22} />
          </div>
          <h2>{topGainers.length}</h2>
        </div>
        <div className="card watchlist-card">
          <div className="card-header-box">
            <h3>My Watchlist</h3>
            <Star className="card-icon" size={22} />
          </div>
          <h2>{watchlist.length}</h2>
        </div>
      </div>

      {/* Side-by-Side Dashboard Grid */}
      {stockData && (
        <div className="main-grid">
          {/* 4. Stock Details Panel (Label Left, Value Right Layout) */}
          <div className="grid-card stock-details-panel">
            <h2><BarChart3 size={20} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> Stock Details ({stockData.symbol})</h2>
            <div className="info-list">
              <p><span className="label">Open Price</span> <span className="value">${stockData.open_price}</span></p>
              <p><span className="label">High Price</span> <span className="value-high">${stockData.high_price}</span></p>
              <p><span className="label">Low Price</span> <span className="value-low">${stockData.low_price}</span></p>
              <p><span className="label">Close Price</span> <span className="value">${stockData.close_price}</span></p>
              <p><span className="label">Volume</span> <span className="value-volume">{stockData.volume}</span></p>
            </div>
            <button className="save-btn" onClick={saveStock}>
              ⭐ Save to Watchlist
            </button>
          </div>

          {/* 5. Latest News Section with Clean Card Layout */}
          <div className="grid-card news-panel">
            <h2><Newspaper size={20} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> Latest News</h2>
            <div className="news-scroll">
              {news.map((item, index) => (
                <div key={index} className="news-item-card">
                  <h4>{item.title}</h4>
                  <p className="news-date">{item.published}</p>
                  <a href={item.link} target="_blank" rel="noreferrer" className="news-link-btn">
                    Read More →
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* 6. Chart Container with Polished Height */}
          <div className="grid-card chart-panel">
            <h2>📈 Last 7 Days Price Chart</h2>
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ background: '#0f172a', color: '#fff', borderRadius: '8px' }}
                  />
                  <Line type="monotone" dataKey="price" stroke="#2563eb" strokeWidth={3.5} dot={{ r: 4, strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* 7. Tables Container with Sticky Dark Blue Headers & Row Hover Effects */}
      <div className="tables-container">
        <div className="table-section-box">
          <h2 className="section-title">🚀 Top Gainers Today</h2>
          <div className="table-wrapper-scroll">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th>Price</th>
                  <th>Gain %</th>
                </tr>
              </thead>
              <tbody>
                {topGainers.map((stock, index) => (
                  <tr key={index}>
                    <td><strong>{stock.symbol}</strong></td>
                    <td>${stock.price}</td>
                    <td className="positive-gain">+{stock.change}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {watchlist.length > 0 && (
          <div className="table-section-box">
            <h2 className="section-title">⭐ My Watchlist</h2>
            <div className="table-wrapper-scroll">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Symbol</th>
                    <th>Open</th>
                    <th>High</th>
                    <th>Low</th>
                    <th>Close</th>
                    <th>Volume</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {watchlist.map((stock) => (
                    <tr key={stock.id}>
                      <td><span className="badge-symbol">{stock.symbol}</span></td>
                      <td>${stock.open_price}</td>
                      <td>${stock.high_price}</td>
                      <td>${stock.low_price}</td>
                      <td>${stock.close_price}</td>
                      <td>{stock.volume}</td>
                      <td>
                        <button className="delete-btn" onClick={() => deleteStock(stock.id)}>
                          <Trash2 size={14} style={{ inlineSize: 'auto', marginRight: '4px', verticalAlign: 'middle' }} /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;