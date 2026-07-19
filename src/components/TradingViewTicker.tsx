"use client";
import { useEffect, useRef } from "react";

export default function TradingViewTicker() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const locale = navigator.language || "en-US";
    const region = (locale.split("-")[1] || "US").toUpperCase();

    const currencyMap: Record<string, string> = {
      IN: "INR",
      AE: "AED",
      US: "USD",
      GB: "GBP",
      FR: "EUR",
      DE: "EUR",
    };
    const currency = currencyMap[region] || "USD";

    const symbolsByCurrency: Record<string, Array<Record<string, string>>> = {
      INR: [
        { proName: "MCX:GOLD", title: "Gold" },
        { proName: "MCX:SILVER", title: "Silver" },
        { proName: "MCX:PLATINUM", title: "Platinum" },
        { proName: "MCX:PALLADIUM", title: "Palladium" },
      ],
      AED: [
        { proName: "OANDA:XAUUSD", title: "Gold" },
        { proName: "OANDA:XAGUSD", title: "Silver" },
        { proName: "OANDA:XPTUSD", title: "Platinum" },
        { proName: "OANDA:XPDUSD", title: "Palladium" },
      ],
      USD: [
        { proName: "OANDA:XAUUSD", title: "Gold" },
        { proName: "OANDA:XAGUSD", title: "Silver" },
        { proName: "OANDA:XPTUSD", title: "Platinum" },
        { proName: "OANDA:XPDUSD", title: "Palladium" },
      ],
    };

    const symbols = symbolsByCurrency[currency] || symbolsByCurrency["USD"];

    const config = {
      symbols,
      colorTheme: "dark",
      isTransparent: true,
      displayMode: "adaptive",
      locale: navigator.language || "en",
    };

    const el = containerRef.current;
    if (!el) return;
    el.innerHTML = "";

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.async = true;
    // The TradingView embed expects the JSON config as the script contents
    script.innerHTML = JSON.stringify(config);
    el.appendChild(script);
  }, []);

  return (
    <div className="ticker-inline">
      <div ref={containerRef} className="tradingview-widget-container">
        <div className="tradingview-widget-container__widget" />
      </div>
    </div>
  );
}
