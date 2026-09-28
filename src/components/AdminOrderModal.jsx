import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { 
  X, 
  Download, 
  FileSpreadsheet, 
  TrendingUp, 
  Package, 
  Users, 
  Building2, 
  Calendar, 
  MapPin, 
  Search, 
  Trash2, 
  RefreshCw,
  ExternalLink,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const AdminOrderModal = () => {
  const { 
    orders, 
    isAdminOpen, 
    setIsAdminOpen, 
    exportOrdersToCSV, 
    deleteOrder, 
    resetOrders 
  } = useCart();

  const { lang, isRTL } = useLanguage();
  const isArabic = lang === 'ar';

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all' | 'Retail / Personal' | 'Enterprise / Brand'
  const [copiedScript, setCopiedScript] = useState(false);

  if (!isAdminOpen) return null;

  // Analytics Calculations
  const totalRevenue = orders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
  const totalUnits = orders.reduce((sum, o) => sum + (o.totalItems || 0), 0);
  const enterpriseOrders = orders.filter(o => o.clientType === 'Enterprise / Brand');
  const retailOrders = orders.filter(o => o.clientType === 'Retail / Personal');

  // Filtered list
  const filteredOrders = orders.filter(o => {
    const matchesSearch = 
      o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.deliveryCity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.items.some(i => i.name.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesType = filterType === 'all' || o.clientType === filterType;
    return matchesSearch && matchesType;
  });

  const copyGoogleAppsScript = () => {
    const script = `// ==========================================
// Revive Papers — 1-Click Google Sheet Sync
// Paste into Google Sheets > Extensions > Apps Script
// ==========================================
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  
  // Header row if empty
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Order ID", "Timestamp", "Customer / Brand", "City / Governorate", "Segment", "Items Summary", "Total Units", "Total EGP", "Notes", "Status"]);
  }
  
  var itemsText = data.items.map(function(i) { return i.name + " (" + i.quantity + ")"; }).join(", ");
  
  sheet.appendRow([
    data.id,
    data.dateFormatted,
    data.customerName,
    data.deliveryCity,
    data.clientType,
    itemsText,
    data.totalItems,
    data.totalPrice,
    data.notes,
    data.status
  ]);
  
  return ContentService.createTextOutput(JSON.stringify({ status: "success" })).setMimeType(ContentService.MimeType.JSON);
}`;
    navigator.clipboard.writeText(script);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-in fade-in">
      <div 
        className="relative w-full max-w-6xl max-h-[92vh] bg-background rounded-3xl border border-border shadow-paper-xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{ textAlign: isRTL ? 'right' : 'left' }}
      >
        
        {/* Top Modal Header */}
        <div className="p-5 sm:p-6 border-b border-border/80 flex items-center justify-between bg-card/80">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-primary text-accent flex items-center justify-center shadow-xs">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-foreground">
                  {isArabic ? 'لوحة تحكم وتصدير الطلبات' : 'Order Intelligence & Sheet Export'}
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold">
                  Admin Studio
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                {isArabic 
                  ? 'سجل المبيعات، تحليل الكميات، وتصدير فوري لجداول إكسل وجوجل شيت' 
                  : 'Track who ordered, when, exact quantities, revenue analysis, and export to spreadsheets'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={exportOrdersToCSV}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-all shadow-xs active:scale-95"
              title="Download Excel / CSV Spreadsheet"
            >
              <Download className="w-4 h-4" />
              <span>{isArabic ? 'تصدير إكسل (CSV)' : 'Export Excel (.csv)'}</span>
            </button>

            <button
              onClick={() => setIsAdminOpen(false)}
              className="p-2.5 rounded-xl border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close admin modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          
          {/* 4 Summary Analytics Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            
            {/* Total Revenue */}
            <div className="p-4 rounded-2xl bg-card border border-border shadow-xs space-y-1">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium">{isArabic ? 'إجمالي المبيعات' : 'Total Order Value'}</span>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="font-mono text-xl sm:text-2xl font-extrabold text-foreground">
                EGP {totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
              <span className="text-[10px] text-muted-foreground block">
                {orders.length} {isArabic ? 'طلبيات مسجلة' : 'total recorded inquiries'}
              </span>
            </div>

            {/* Total Units */}
            <div className="p-4 rounded-2xl bg-card border border-border shadow-xs space-y-1">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium">{isArabic ? 'إجمالي القطع' : 'Total Units Sold'}</span>
                <Package className="w-4 h-4 text-primary" />
              </div>
              <div className="font-mono text-xl sm:text-2xl font-extrabold text-foreground">
                {totalUnits.toLocaleString()}
              </div>
              <span className="text-[10px] text-muted-foreground block">
                {isArabic ? 'قطع وأظرف وعلب مصنوعة' : 'bags, boxes, stationery units'}
              </span>
            </div>

            {/* Enterprise Orders */}
            <div className="p-4 rounded-2xl bg-card border border-border shadow-xs space-y-1">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium">{isArabic ? 'طلبات الشركات' : 'Enterprise Brands'}</span>
                <Building2 className="w-4 h-4 text-amber-700" />
              </div>
              <div className="font-mono text-xl sm:text-2xl font-extrabold text-foreground">
                {enterpriseOrders.length}
              </div>
              <span className="text-[10px] text-muted-foreground block">
                {isArabic ? 'كميات جملة للعلامات التجارية' : 'wholesale custom packaging'}
              </span>
            </div>

            {/* Retail Orders */}
            <div className="p-4 rounded-2xl bg-card border border-border shadow-xs space-y-1">
              <div className="flex items-center justify-between text-muted-foreground">
                <span className="text-xs font-medium">{isArabic ? 'طلبات الأفراد' : 'Retail Customers'}</span>
                <Users className="w-4 h-4 text-sky-700" />
              </div>
              <div className="font-mono text-xl sm:text-2xl font-extrabold text-foreground">
                {retailOrders.length}
              </div>
              <span className="text-[10px] text-muted-foreground block">
                {isArabic ? 'دفاتر، أظرف، كروت بذور' : 'single items & gift sets'}
              </span>
            </div>

          </div>

          {/* Controls: Search, Filter, Export Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
            
            {/* Search Box */}
            <div className="relative flex-1">
              <Search className={`absolute top-3 ${isRTL ? 'right-3' : 'left-3'} w-4 h-4 text-muted-foreground`} />
              <input
                type="text"
                placeholder={isArabic ? 'ابحث باسم العميل، المحافظة، أو المنتج...' : 'Search by client name, city, or product...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full py-2.5 ${isRTL ? 'pr-9 pl-3' : 'pl-9 pr-3'} rounded-xl bg-card border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary`}
              />
            </div>

            {/* Type Filters */}
            <div className="flex items-center gap-1.5 shrink-0 overflow-x-auto">
              <button
                onClick={() => setFilterType('all')}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  filterType === 'all' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-card border border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {isArabic ? 'الكل' : 'All'} ({orders.length})
              </button>

              <button
                onClick={() => setFilterType('Enterprise / Brand')}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  filterType === 'Enterprise / Brand' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-card border border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {isArabic ? 'الشركات' : 'Enterprise'} ({enterpriseOrders.length})
              </button>

              <button
                onClick={() => setFilterType('Retail / Personal')}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  filterType === 'Retail / Personal' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-card border border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {isArabic ? 'الأفراد' : 'Retail'} ({retailOrders.length})
              </button>
            </div>

            {/* Mobile Export Button */}
            <button
              onClick={exportOrdersToCSV}
              className="sm:hidden w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-bold"
            >
              <Download className="w-4 h-4" />
              <span>{isArabic ? 'تصدير إكسل (CSV)' : 'Export Excel (.csv)'}</span>
            </button>
          </div>

          {/* Orders Data Table */}
          <div className="rounded-2xl border border-border overflow-hidden bg-card shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="bg-muted/70 text-foreground/80 border-b border-border font-semibold">
                  <tr>
                    <th className="py-3 px-4 text-left font-mono">{isArabic ? 'رقم الطلب' : 'Order ID'}</th>
                    <th className="py-3 px-4 text-left">{isArabic ? 'التاريخ والوقت' : 'Date & Time'}</th>
                    <th className="py-3 px-4 text-left">{isArabic ? 'العميل / البراند' : 'Customer / Brand'}</th>
                    <th className="py-3 px-4 text-left">{isArabic ? 'المحافظة' : 'City / Gov.'}</th>
                    <th className="py-3 px-4 text-left">{isArabic ? 'النوع' : 'Segment'}</th>
                    <th className="py-3 px-4 text-left">{isArabic ? 'المنتجات والكميات' : 'Products & Quantities'}</th>
                    <th className="py-3 px-4 text-right">{isArabic ? 'الإجمالي' : 'Total'}</th>
                    <th className="py-3 px-4 text-center">{isArabic ? 'إجراء' : 'Action'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-12 text-center text-muted-foreground">
                        <AlertCircle className="w-8 h-8 mx-auto text-muted-foreground/60 mb-2" />
                        <p>{isArabic ? 'لا توجد طلبات مطابقة للبحث' : 'No matching orders found'}</p>
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                        {/* Order ID */}
                        <td className="py-3.5 px-4 font-mono font-bold text-primary whitespace-nowrap">
                          #{order.id}
                        </td>

                        {/* Date */}
                        <td className="py-3.5 px-4 whitespace-nowrap text-muted-foreground font-mono text-[11px]">
                          {order.dateFormatted}
                        </td>

                        {/* Customer Name */}
                        <td className="py-3.5 px-4 font-bold text-foreground max-w-[180px] truncate" title={order.customerName}>
                          {order.customerName}
                        </td>

                        {/* City */}
                        <td className="py-3.5 px-4 text-muted-foreground whitespace-nowrap">
                          {order.deliveryCity}
                        </td>

                        {/* Segment Badge */}
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            order.clientType === 'Enterprise / Brand'
                              ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                              : 'bg-amber-100 text-amber-900 border border-amber-300'
                          }`}>
                            {order.clientType}
                          </span>
                        </td>

                        {/* Items Breakdown */}
                        <td className="py-3.5 px-4">
                          <div className="space-y-0.5 max-w-[280px]">
                            {order.items.map((it, idx) => (
                              <div key={idx} className="flex items-center justify-between gap-2 text-[11px]">
                                <span className="font-medium text-foreground truncate" title={it.name}>
                                  {it.name}
                                </span>
                                <span className="font-mono font-bold text-primary shrink-0">
                                  ×{it.quantity.toLocaleString()}
                                </span>
                              </div>
                            ))}
                            {order.notes && order.notes !== 'None / لا توجد ملاحظات' && (
                              <p className="text-[10px] text-muted-foreground italic truncate pt-0.5" title={order.notes}>
                                📝 {order.notes}
                              </p>
                            )}
                          </div>
                        </td>

                        {/* Total */}
                        <td className="py-3.5 px-4 text-right font-mono font-bold text-foreground whitespace-nowrap">
                          EGP {order.totalPrice.toFixed(2)}
                        </td>

                        {/* Delete Action */}
                        <td className="py-3.5 px-4 text-center">
                          <button
                            onClick={() => deleteOrder(order.id)}
                            className="p-1.5 rounded-lg text-muted-foreground hover:text-red-600 hover:bg-red-50 transition-colors"
                            title="Remove order record"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Google Sheets Automated Webhook Integration Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/5 via-primary/5 to-emerald-950/5 border border-primary/20 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
                  <h4 className="font-serif text-sm font-bold text-foreground">
                    {isArabic ? 'ربط آلي مع جوجل شيت (Google Sheets Webhook)' : 'Auto-Sync with Google Sheets in Real Time'}
                  </h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {isArabic 
                    ? 'انسخ كود Google Apps Script بنقرة واحدة والصقه في جوجل شيت ليتم تسجيل كل طلب تلقائياً في صف جديد لحظة ضغط العميل على واتساب.'
                    : 'Copy this 15-line Google Apps Script snippet into any Google Sheet. Every customer inquiry on WhatsApp will automatically insert a row in your sheet.'}
                </p>
              </div>

              <button
                onClick={copyGoogleAppsScript}
                className="px-4 py-2 rounded-xl bg-card border border-primary/30 hover:bg-muted text-primary text-xs font-bold shrink-0 transition-colors flex items-center justify-center gap-1.5 shadow-xs"
              >
                {copiedScript ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{isArabic ? 'تم نسخ الكود!' : 'Code Copied!'}</span>
                  </>
                ) : (
                  <>
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{isArabic ? 'نسخ كود جوجل شيت' : 'Copy Sheet Script'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-border bg-card/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{isArabic ? 'إجمالي الطلبيات:' : 'Showing'} {filteredOrders.length} {isArabic ? 'طلب' : 'orders'}</span>
            <span>•</span>
            <button
              onClick={resetOrders}
              className="text-primary hover:underline font-medium inline-flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              <span>{isArabic ? 'استعادة العينات التجريبية' : 'Reset sample data'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={exportOrdersToCSV}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary-700 text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <Download className="w-4 h-4 text-accent" />
              <span>{isArabic ? 'تحميل جدول المبيعات (Excel / CSV)' : 'Download Orders Spreadsheet (.csv)'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
