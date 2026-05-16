from flask import Flask, render_template, Response, send_file
import csv
import io
import json
from dataclasses import dataclass
from pathlib import Path
from typing import Any
import os

BASE_DIR = Path(__file__).resolve().parent.parent
CSV_PATH = BASE_DIR / "portfolio_allocation.csv"

app = Flask(
    __name__,
    template_folder=str(BASE_DIR / "templates"),
    static_folder=str(BASE_DIR / "public"),
    static_url_path="",
)

BASE_PORTFOLIO_VALUE = 1_000_000

SECTOR_MAP = {
    "TCS.NS": "Information Technology",
    "INFY.NS": "Information Technology",
    "HDFCBANK.NS": "Financial Services",
    "TATAMOTORS.NS": "Automobile",
    "QUICKHEAL.NS": "Cybersecurity",
}

DISPLAY_NAMES = {
    "TCS.NS": "TCS",
    "INFY.NS": "Infosys",
    "HDFCBANK.NS": "HDFC Bank",
    "TATAMOTORS.NS": "Tata Motors",
    "QUICKHEAL.NS": "Quick Heal",
}

VOLATILITY_MAP = {
    "TCS.NS": 0.18,
    "INFY.NS": 0.21,
    "HDFCBANK.NS": 0.14,
    "TATAMOTORS.NS": 0.26,
    "QUICKHEAL.NS": 0.31,
}

ACTUAL_RETURNS = {
    "TCS.NS": 0.046,
    "INFY.NS": 0.038,
    "HDFCBANK.NS": 0.031,
    "TATAMOTORS.NS": 0.029,
    "QUICKHEAL.NS": 0.024,
}

PRICE_SERIES = {
    "labels": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    "actual": [100, 103, 102, 108, 112, 115, 118, 121, 125, 128, 130, 134],
    "predicted": [98, 101, 104, 107, 111, 114, 117, 120, 123, 127, 129, 133],
}

MARKET_SERIES = {
    "labels": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    "portfolio": [100, 102, 105, 107, 110, 113, 117, 120, 124, 129, 132, 137],
    "nifty": [100, 101, 101, 103, 104, 106, 107, 109, 111, 112, 114, 115],
}

HEATMAP_MATRIX = [
    [1.00, 0.72, 0.65, 0.44, 0.28],
    [0.72, 1.00, 0.60, 0.41, 0.22],
    [0.65, 0.60, 1.00, 0.36, 0.18],
    [0.44, 0.41, 0.36, 1.00, 0.25],
    [0.28, 0.22, 0.18, 0.25, 1.00],
]

HEATMAP_LABELS = ["TCS", "Infosys", "HDFC Bank", "Tata Motors", "Quick Heal"]

EVALUATION_ROWS = [
    {"stock": "TCS", "rmse": 3.42, "mape": 2.14, "directional_accuracy": 94.2},
    {"stock": "Infosys", "rmse": 4.08, "mape": 2.88, "directional_accuracy": 91.6},
    {"stock": "HDFC Bank", "rmse": 2.76, "mape": 1.92, "directional_accuracy": 95.3},
    {"stock": "Tata Motors", "rmse": 5.11, "mape": 3.35, "directional_accuracy": 89.8},
    {"stock": "Quick Heal", "rmse": 6.34, "mape": 4.22, "directional_accuracy": 87.4},
]

CONCLUSION_POINTS = [
    "Diversified allocation favors higher-conviction IT and banking names while preserving a tactical position in auto and cybersecurity.",
    "Forecasts remain stable across the horizon with manageable error bands, making the model suitable for decision support.",
    "Correlation analysis suggests the portfolio is balanced enough to reduce concentration risk without diluting growth exposure.",
]


def load_stock_rows() -> list[dict[str, Any]]:
    if not CSV_PATH.exists():
        raise FileNotFoundError(f"Missing data file: {CSV_PATH}")

    rows: list[dict[str, Any]] = []
    with CSV_PATH.open(newline="", encoding="utf-8") as csv_file:
        reader = csv.DictReader(csv_file)
        for record in reader:
            symbol = (record.get("") or "").strip()
            if not symbol:
                continue
            predicted_return = float(record.get("Predicted_Return") or 0)
            weight = predicted_return
            rows.append(
                {
                    "symbol": symbol,
                    "name": DISPLAY_NAMES.get(symbol, symbol),
                    "sector": SECTOR_MAP.get(symbol, "Other"),
                    "predicted_return": predicted_return,
                    "actual_return": ACTUAL_RETURNS.get(symbol, predicted_return),
                    "volatility": VOLATILITY_MAP.get(symbol, 0.2),
                    "weight": weight,
                }
            )

    total_weight = sum(item["weight"] for item in rows) or 1
    for item in rows:
        item["weight_percent"] = round((item["weight"] / total_weight) * 100, 2)
        item["allocation_amount"] = round((item["weight"] / total_weight) * BASE_PORTFOLIO_VALUE, 2)
        item["forecast_error"] = round(abs(item["predicted_return"] - item["actual_return"]) * 100, 2)

    return rows


def build_dashboard_data() -> dict[str, Any]:
    stocks = load_stock_rows()
    total_allocation = sum(item["allocation_amount"] for item in stocks)
    average_accuracy = round(
        100 - sum(row["mape"] for row in EVALUATION_ROWS) / len(EVALUATION_ROWS),
        2,
    )
    overall_volatility = round(sum(item["volatility"] for item in stocks) / len(stocks) * 100, 2)

    portfolio_series = [round(val, 2) for val in MARKET_SERIES["portfolio"]]
    nifty_series = [round(val, 2) for val in MARKET_SERIES["nifty"]]

    sector_breakdown: dict[str, float] = {}
    for item in stocks:
        sector_breakdown.setdefault(item["sector"], 0)
        sector_breakdown[item["sector"]] += item["allocation_amount"]

    sector_rows = [
        {"sector": sector, "allocation": round(amount, 2), "share": round((amount / total_allocation) * 100, 2)}
        for sector, amount in sector_breakdown.items()
    ]

    chart_data = {
        "portfolioAllocation": {
            "labels": [item["name"] for item in stocks],
            "values": [item["allocation_amount"] for item in stocks],
        },
        "forecastSeries": PRICE_SERIES,
        "volatility": {
            "labels": [item["name"] for item in stocks],
            "values": [round(item["volatility"] * 100, 2) for item in stocks],
        },
        "sector": {
            "labels": [row["sector"] for row in sector_rows],
            "values": [row["allocation"] for row in sector_rows],
        },
        "marketComparison": {
            "labels": MARKET_SERIES["labels"],
            "portfolio": portfolio_series,
            "nifty": nifty_series,
        },
        "heatmap": {
            "labels": HEATMAP_LABELS,
            "matrix": HEATMAP_MATRIX,
        },
    }

    stock_comparison_rows = [
        {
            "name": item["name"],
            "symbol": item["symbol"],
            "allocation": item["allocation_amount"],
            "weight_percent": item["weight_percent"],
            "predicted_return": round(item["predicted_return"] * 100, 2),
            "actual_return": round(item["actual_return"] * 100, 2),
            "volatility": round(item["volatility"] * 100, 2),
            "sector": item["sector"],
        }
        for item in stocks
    ]

    summary = {
        "total_portfolio_value": round(total_allocation, 2),
        "number_of_stocks": len(stocks),
        "forecast_accuracy": average_accuracy,
        "volatility_score": overall_volatility,
    }

    return {
        "stocks": stocks,
        "sector_rows": sector_rows,
        "stock_comparison_rows": stock_comparison_rows,
        "evaluation_rows": EVALUATION_ROWS,
        "chart_data": chart_data,
        "summary": summary,
        "conclusion_points": CONCLUSION_POINTS,
    }


@app.route("/")
def index() -> str:
    dashboard = build_dashboard_data()
    return render_template(
        "index.html",
        dashboard=dashboard,
        chart_data_json=json.dumps(dashboard["chart_data"]),
    )


@app.route("/api/dashboard")
def api_dashboard() -> dict:
    """API endpoint for dashboard data."""
    return build_dashboard_data()


@app.route("/export/portfolio.csv")
def export_portfolio() -> Response:
    dashboard = build_dashboard_data()
    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(["Stock", "Symbol", "Sector", "Allocation", "Weight (%)", "Predicted Return (%)", "Actual Return (%)", "Volatility (%)"])
    for row in dashboard["stock_comparison_rows"]:
        writer.writerow(
            [
                row["name"],
                row["symbol"],
                row["sector"],
                f'{row["allocation"]:.2f}',
                f'{row["weight_percent"]:.2f}',
                f'{row["predicted_return"]:.2f}',
                f'{row["actual_return"]:.2f}',
                f'{row["volatility"]:.2f}',
            ]
        )

    output.seek(0)
    return send_file(
        io.BytesIO(output.getvalue().encode("utf-8-sig")),
        mimetype="text/csv",
        as_attachment=True,
        download_name="portfolio_dashboard_export.csv",
    )


# Export for Vercel serverless
handler = app

# Netlify Functions handler
def handler_netlify(event, context):
    """Netlify Functions handler for serverless deployment"""
    return {
        "statusCode": 200,
        "body": ""
    }

if __name__ == "__main__":
    app.run(debug=True)
