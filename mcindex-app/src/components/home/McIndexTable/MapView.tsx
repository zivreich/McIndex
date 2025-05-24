"use client";

import React, { useState, useMemo } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";
import type { EnhancedCountryProductInfo } from './McIndexContent';
import { useCurrency } from "@/contexts/CurrencyContext";

// World map topology URL (using the free world-50m.json from unpkg)
const geoUrl = "https://unpkg.com/world-atlas/countries-50m.json";

// Country code mappings for react-simple-maps
const countryCodeMapping: Record<string, string> = {
  "USA": "840", "US": "840",
  "GBR": "826", "GB": "826", "UK": "826",
  "DEU": "276", "DE": "276", "GER": "276",
  "FRA": "250", "FR": "250",
  "JPN": "392", "JP": "392",
  "CHN": "156", "CN": "156",
  "IND": "356", "IN": "356",
  "BRA": "076", "BR": "076",
  "CAN": "124", "CA": "124",
  "AUS": "036", "AU": "036",
  "RUS": "643", "RU": "643",
  "ITA": "380", "IT": "380",
  "ESP": "724", "ES": "724",
  "MEX": "484", "MX": "484",
  "ARG": "032", "AR": "032",
  "ZAF": "710", "ZA": "710",
  "KOR": "410", "KR": "410",
  "TUR": "792", "TR": "792",
  "IDN": "360", "ID": "360",
  "SAU": "682", "SA": "682",
  "NLD": "528", "NL": "528",
  "CHE": "756", "CH": "756",
  "SWE": "752", "SE": "752",
  "NOR": "578", "NO": "578",
  "DNK": "208", "DK": "208",
  "FIN": "246", "FI": "246",
  "BEL": "056", "BE": "056",
  "AUT": "040", "AT": "040",
  "PRT": "620", "PT": "620",
  "GRC": "300", "GR": "300",
  "POL": "616", "PL": "616",
  "CZE": "203", "CZ": "203",
  "HUN": "348", "HU": "348",
  "BGR": "100", "BG": "100",
  "ROU": "642", "RO": "642",
  "HRV": "191", "HR": "191",
  "SVK": "703", "SK": "703",
  "SVN": "705", "SI": "705",
  "EST": "233", "EE": "233",
  "LVA": "428", "LV": "428",
  "LTU": "440", "LT": "440",
  "UKR": "804", "UA": "804",
  "ISR": "376", "IL": "376",
  "ARE": "784", "AE": "784",
  "QAT": "634", "QA": "634",
  "KWT": "414", "KW": "414",
  "OMN": "512", "OM": "512",
  "JOR": "400", "JO": "400",
  "LBN": "422", "LB": "422",
  "EGY": "818", "EG": "818",
  "MAR": "504", "MA": "504",
  "TUN": "788", "TN": "788",
  "DZA": "012", "DZ": "012",
  "NGA": "566", "NG": "566",
  "KEN": "404", "KE": "404",
  "GHA": "288", "GH": "288",
  "THA": "764", "TH": "764",
  "VNM": "704", "VN": "704",
  "SGP": "702", "SG": "702",
  "MYS": "458", "MY": "458",
  "PHL": "608", "PH": "608",
  "TKY": "392", // Special handling for Tokyo/Japan
  "HKG": "344", "HK": "344",
  "TWN": "158", "TW": "158",
  "NZL": "554", "NZ": "554",
  "CHL": "152", "CL": "152",
  "PER": "604", "PE": "604",
  "COL": "170", "CO": "170",
  "VEN": "862", "VE": "862",
  "URY": "858", "UY": "858",
  "BOL": "068", "BO": "068",
  "ECU": "218", "EC": "218",
  "PRY": "600", "PY": "600",
  "UZB": "860", "UZ": "860",
  "KAZ": "398", "KZ": "398",
  "AZE": "031", "AZ": "031",
  "GEO": "268", "GE": "268",
  "ARM": "051", "AM": "051",
  "MDA": "498", "MD": "498",
  "BLR": "112", "BY": "112",
  "LKA": "144", "LK": "144",
  "BGD": "050", "BD": "050",
  "PAK": "586", "PK": "586",
  "AFG": "004", "AF": "004",
  "IRN": "364", "IR": "364",
  "IRQ": "368", "IQ": "368",
  "LBY": "434", "LY": "434",
  "SUD": "729", "SD": "729",
  "ETH": "231", "ET": "231",
  "UGA": "800", "UG": "800",
  "TZA": "834", "TZ": "834",
  "ZMB": "894", "ZM": "894",
  "ZWE": "716", "ZW": "716",
  "BWA": "072", "BW": "072",
  "NAM": "516", "NA": "516",
  "AGO": "024", "AO": "024",
  "MOZ": "508", "MZ": "508",
  "MDG": "450", "MG": "450",
  "MWI": "454", "MW": "454",
  "RWA": "646", "RW": "646",
  "BDI": "108", "BI": "108",
  "CMR": "120", "CM": "120",
  "TCD": "148", "TD": "148",
  "CAF": "140", "CF": "140",
  "COG": "178", "CG": "178",
  "COD": "180", "CD": "180",
  "GAB": "266", "GA": "266",
  "GNQ": "226", "GQ": "226",
  "STP": "678", "ST": "678",
  "CIV": "384", "CI": "384",
  "LBR": "430", "LR": "430",
  "SLE": "694", "SL": "694",
  "GIN": "324", "GN": "324",
  "GMB": "270", "GM": "270",
  "SEN": "686", "SN": "686",
  "MRT": "478", "MR": "478",
  "MLI": "466", "ML": "466",
  "BFA": "854", "BF": "854",
  "NER": "562", "NE": "562",
  "TGO": "768", "TG": "768",
  "BEN": "204", "BJ": "204",
};

// Color scale functions
const getColorFromPrice = (price: number | null, min: number, max: number): string => {
  if (price === null || price === undefined) return '#e5e5e5'; // Gray for no data
  
  if (min === max) return '#3b82f6'; // Blue if all prices are the same
  
  // Normalize price to 0-1 range
  const normalized = (price - min) / (max - min);
  
  // Generate color based on normalized value (green = cheaper, red = expensive)
  if (normalized <= 0.5) {
    // Green to yellow
    const intensity = Math.round((1 - normalized * 2) * 255);
    return `rgb(${255 - intensity}, 255, ${intensity})`;
  } else {
    // Yellow to red
    const intensity = Math.round((normalized - 0.5) * 2 * 255);
    return `rgb(255, ${255 - intensity}, 0)`;
  }
};

interface MapDataPoint {
  countryName: string;
  countryCode: string;
  localPrice: number | null;
  globalPrice: number | null;
  currencyCode: string;
  geoId: string; // For react-simple-maps
}

interface TooltipData {
  countryName: string;
  globalPrice: number | null;
  localPrice: number | null;
  currencySymbol: string;
  globalCurrencyCode: string;
  localCurrencyCode: string;
  position: { x: number; y: number };
}

interface MapViewProps {
  countryProductData: EnhancedCountryProductInfo[];
  timePeriodLabels: Record<number, string>;
  selectedTimePeriod: number;
}

export function MapView({ 
  countryProductData, 
  timePeriodLabels, 
  selectedTimePeriod 
}: MapViewProps) {
  const { selectedCurrency } = useCurrency();
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);

  // Process the data for map visualization
  const { mapData, minPrice, maxPrice } = useMemo(() => {
    const dataWithPrices = countryProductData.filter(item => item.currentGlobalPrice !== null);
    
    const prices = dataWithPrices.map(item => item.currentGlobalPrice!);
    const min = prices.length > 0 ? Math.min(...prices) : 0;
    const max = prices.length > 0 ? Math.max(...prices) : 0;

    const processedData: MapDataPoint[] = countryProductData.map(item => {
      // Try to map country code to geographic ID
      const geoId = countryCodeMapping[item.countryCode.toUpperCase()] || 
                   countryCodeMapping[item.countryCode] || 
                   item.countryCode;

      return {
        countryName: item.countryName,
        countryCode: item.countryCode,
        localPrice: item.pricesForProduct.currentLocalPrice,
        globalPrice: item.currentGlobalPrice,
        currencyCode: item.currencyMeta.code,
        geoId
      };
    });

    return { mapData: processedData, minPrice: min, maxPrice: max };
  }, [countryProductData]);

  // Create a lookup map for country data
  const countryDataMap = useMemo(() => {
    const map = new Map<string, MapDataPoint>();
    mapData.forEach(item => {
      map.set(item.geoId, item);
      // Also map by country code for fallback
      map.set(item.countryCode.toUpperCase(), item);
    });
    return map;
  }, [mapData]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleMouseEnter = (geo: any, event: React.MouseEvent<SVGPathElement>) => {
    const geoId = geo.id || geo.properties?.ISO_N3;
    const countryData = countryDataMap.get(String(geoId)) || 
                       countryDataMap.get(geo.properties?.ISO_A2) ||
                       countryDataMap.get(geo.properties?.ISO_A3);

    if (countryData) {
      setTooltip({
        countryName: countryData.countryName,
        globalPrice: countryData.globalPrice,
        localPrice: countryData.localPrice,
        currencySymbol: selectedCurrency.symbol,
        globalCurrencyCode: selectedCurrency.code,
        localCurrencyCode: countryData.currencyCode,
        position: { x: event.clientX, y: event.clientY }
      });
    }
  };

  const handleMouseMove = (event: React.MouseEvent<SVGPathElement>) => {
    if (tooltip) {
      setTooltip(prev => prev ? {
        ...prev,
        position: { x: event.clientX, y: event.clientY }
      } : null);
    }
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getCountryColor = (geo: any): string => {
    const geoId = geo.id || geo.properties?.ISO_N3;
    const countryData = countryDataMap.get(String(geoId)) || 
                       countryDataMap.get(geo.properties?.ISO_A2) ||
                       countryDataMap.get(geo.properties?.ISO_A3);
    
    if (!countryData || countryData.globalPrice === null) {
      return '#e5e5e5'; // Gray for no data
    }
    
    return getColorFromPrice(countryData.globalPrice, minPrice, maxPrice);
  };

  const currentPeriodLabel = timePeriodLabels[selectedTimePeriod] || String(selectedTimePeriod);
  const dataCount = mapData.filter(item => item.globalPrice !== null).length;

  return (
    <div className="border rounded-md overflow-hidden bg-background">
      {/* Header */}
      <div className="p-4 border-b bg-muted/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">Global Price Map</h3>
            <p className="text-sm text-muted-foreground">
              Price data for {currentPeriodLabel} ({dataCount} countries with data)
            </p>
          </div>
          
          {/* Legend */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Price Range:</span>
              <div className="flex items-center gap-1">
                <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: getColorFromPrice(minPrice, minPrice, maxPrice) }}></div>
                <span className="text-xs font-mono">
                  {selectedCurrency.symbol}{minPrice.toFixed(2)}
                </span>
              </div>
              <span className="text-muted-foreground">→</span>
              <div className="flex items-center gap-1">
                <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: getColorFromPrice(maxPrice, minPrice, maxPrice) }}></div>
                <span className="text-xs font-mono">
                  {selectedCurrency.symbol}{maxPrice.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative w-full" style={{ height: '500px' }}>
        <ComposableMap
          projectionConfig={{
            scale: 100,
            center: [0, 20]
          }}
          style={{ width: '100%', height: '100%' }}
        >
          <ZoomableGroup>
            <Geographies geography={geoUrl}>
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {({ geographies }: { geographies: any[] }) =>
                geographies.map((geo: any) => ( // eslint-disable-line @typescript-eslint/no-explicit-any
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={getCountryColor(geo)}
                    stroke="#ffffff"
                    strokeWidth={0.5}
                    style={{
                      default: {
                        outline: "none",
                        transition: "all 0.2s ease-in-out"
                      },
                      hover: {
                        outline: "none",
                        filter: "brightness(1.1)",
                        strokeWidth: 1,
                        cursor: "pointer"
                      },
                      pressed: {
                        outline: "none",
                      }
                    }}
                    onMouseEnter={(event: React.MouseEvent<SVGPathElement>) => handleMouseEnter(geo, event)}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                  />
                ))
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>

        {/* Custom Tooltip */}
        {tooltip && (
          <div
            className="fixed z-50 pointer-events-none"
            style={{
              left: `${tooltip.position.x}px`,
              top: `${tooltip.position.y}px`,
              transform: 'translate(-50%, -100%) translateY(-8px)',
            }}
          >
            <div className="relative bg-background/95 backdrop-blur-md border border-white/20 text-foreground shadow-2xl rounded-lg p-3 animate-in fade-in-0 zoom-in-95 overflow-hidden min-w-[200px]">
              {/* Glossy overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent rounded-lg pointer-events-none" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <div className="relative z-10 space-y-2">
                <div className="font-semibold text-sm border-b border-border/30 pb-2">
                  {tooltip.countryName}
                </div>
                <div className="space-y-1 text-xs">
                  {tooltip.globalPrice !== null ? (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Global Price:</span>
                      <span className="font-mono font-medium">
                        {tooltip.currencySymbol}{tooltip.globalPrice.toFixed(2)} {tooltip.globalCurrencyCode}
                      </span>
                    </div>
                  ) : (
                    <div className="text-muted-foreground text-center">No price data available</div>
                  )}
                  {tooltip.localPrice !== null && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Local Price:</span>
                      <span className="font-mono font-medium">
                        {tooltip.localPrice.toFixed(tooltip.localCurrencyCode === 'JPY' ? 0 : 2)} {tooltip.localCurrencyCode}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t bg-muted/20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-gray-300"></div>
              <span>No Data</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-green-400"></div>
              <span>Lower Price</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-red-400"></div>
              <span>Higher Price</span>
            </div>
          </div>
          <div>
            Hover over countries to see detailed price information
          </div>
        </div>
      </div>
    </div>
  );
}
