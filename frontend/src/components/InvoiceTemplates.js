// Shared helpers (optional)
const money = (n) => `$${Number(n || 0).toFixed(2)}`;
const lineTotal = (qty, price) => Number(qty || 0) * Number(price || 0);

/*
  Luxury spacing system (used across all templates):
  - Outer padding: p-12
  - Section gaps: mb-12, pt-6, pb-6
  - Headline sizes: 3xl–4xl
  - Body copy: sm–base with relaxed leading
*/

// 1) MODERN — Clean Blue Professional
export function ModernTemplate({ invoice, company, client, items, subtotal, discount, discountAmount, tax, taxPercent, total, notes }) {
  return (
    <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-200">
      {/* Header */}
      <div className="flex justify-between items-start border-b-4 border-blue-600 pb-8 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">{company.name}</h1>
          <p className="text-sm text-gray-600 whitespace-pre-wrap mt-3 leading-relaxed">{company.address}</p>
          <p className="text-sm text-gray-600 mt-3 leading-relaxed">{company.email} · {company.phone}</p>
        </div>
        <div className="text-right">
          <h2 className="text-5xl font-extrabold text-blue-600 tracking-wide">INVOICE</h2>
          <div className="mt-4">
            <div className="text-xs text-gray-500">Invoice #</div>
            <div className="text-xl font-semibold text-gray-900">{invoice.number}</div>
          </div>
        </div>
      </div>

      {/* Client + Dates */}
      <div className="grid grid-cols-2 gap-12 mb-12">
        <div>
          <h4 className="text-xs font-bold uppercase text-blue-700 mb-2 tracking-wider">Bill To</h4>
          <div className="text-2xl font-semibold text-gray-900">{client.name}</div>
          <p className="whitespace-pre-wrap text-sm text-gray-600 mt-2 leading-relaxed">{client.address}</p>
          <p className="text-sm text-gray-600 mt-3">{client.email} · {client.phone}</p>
        </div>
        <div className="text-sm space-y-4">
          <div className="flex justify-between">
            <span className="text-gray-500">Issue Date:</span>
            <span className="font-medium text-gray-900">{invoice.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Due Date:</span>
            <span className="font-medium text-gray-900">{invoice.dueDate}</span>
          </div>
        </div>
      </div>

      {/* Items */}
      <table className="w-full mb-12">
        <thead className="bg-blue-600 text-white text-xs uppercase tracking-wide">
          <tr>
            <th className="py-4 px-5 text-left font-semibold">Description</th>
            <th className="py-4 px-5 text-center font-semibold w-24">Qty</th>
            <th className="py-4 px-5 text-right font-semibold w-32">Price</th>
            <th className="py-4 px-5 text-right font-semibold w-40">Amount</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={item.id} className={i % 2 === 0 ? 'bg-gray-50' : ''}>
              <td className="py-4 px-5 text-sm text-gray-900">{item.description || '-'}</td>
              <td className="py-4 px-5 text-sm text-center text-gray-700">{item.qty}</td>
              <td className="py-4 px-5 text-sm text-right text-gray-700">{money(item.price)}</td>
              <td className="py-4 px-5 text-sm text-right font-medium text-gray-900">{money(lineTotal(item.qty, item.price))}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="flex justify-end">
        <div className="w-96 bg-gray-50 p-6 rounded-xl space-y-3 text-sm shadow-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium text-gray-900">{money(subtotal)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between">
              <span className="text-gray-600">Discount ({discount}%)</span>
              <span className="text-red-600 font-medium">-{money(discountAmount)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-gray-600">Tax ({taxPercent}%)</span>
            <span className="font-medium text-gray-900">{money(tax)}</span>
          </div>
          <div className="flex justify-between bg-blue-600 text-white text-xl font-bold mt-4 p-4 rounded-lg">
            <span>Total</span>
            <span>{money(total)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {notes && (
        <div className="mt-12 border-t pt-6">
          <h4 className="text-xs font-bold text-gray-700 uppercase mb-2 tracking-wider">Notes</h4>
          <p className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">{notes}</p>
        </div>
      )}
    </div>
  );
}

// 2) CLASSIC — Traditional Black & White
export function ClassicTemplate({ invoice, company, client, items, subtotal, discount, discountAmount, tax, taxPercent, total, notes }) {
  return (
    <div className="bg-white p-12 rounded-2xl border-2 border-gray-900">
      {/* Header */}
      <div className="text-center mb-12 pb-8 border-b-2 border-gray-900">
        <h3 className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">{company.name}</h3>
        <p className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">{company.address}</p>
        <div className="text-sm text-gray-700 mt-2">{company.email} • {company.phone}</div>
      </div>

      <h4 className="text-4xl font-black text-center text-gray-900 mb-12 uppercase tracking-widest">Invoice</h4>

      {/* Details */}
      <div className="grid grid-cols-2 gap-12 mb-12">
        <div className="space-y-6">
          <div>
            <div className="text-xs font-bold text-gray-500 uppercase mb-2 tracking-wider">Invoice Number</div>
            <div className="text-xl font-bold text-gray-900">{invoice.number}</div>
          </div>
          <div>
            <div className="text-xs font-bold text-gray-500 uppercase mb-2 tracking-wider">Date</div>
            <div className="text-gray-900">{invoice.date}</div>
          </div>
          <div>
            <div className="text-xs font-bold text-gray-500 uppercase mb-2 tracking-wider">Due Date</div>
            <div className="text-gray-900">{invoice.dueDate}</div>
          </div>
        </div>
        <div>
          <div className="text-xs font-bold text-gray-500 uppercase mb-3 tracking-wider">Bill To</div>
          <div className="text-2xl font-bold text-gray-900">{client.name}</div>
          <p className="whitespace-pre-wrap text-sm text-gray-700 mt-2 leading-relaxed">{client.address}</p>
          <div className="text-sm text-gray-700 mt-3">
            <div>{client.email}</div>
            <div>{client.phone}</div>
          </div>
        </div>
      </div>

      {/* Items */}
      <table className="w-full mb-12 border-t-2 border-b-2 border-gray-900">
        <thead>
          <tr className="border-b border-gray-900">
            <th className="py-4 text-left text-sm font-extrabold text-gray-900">Description</th>
            <th className="py-4 text-center text-sm font-extrabold text-gray-900 w-24">Qty</th>
            <th className="py-4 text-right text-sm font-extrabold text-gray-900 w-32">Rate</th>
            <th className="py-4 text-right text-sm font-extrabold text-gray-900 w-40">Amount</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-b border-gray-300">
              <td className="py-4 text-sm text-gray-800">{item.description || '-'}</td>
              <td className="py-4 text-sm text-center text-gray-800">{item.qty}</td>
              <td className="py-4 text-sm text-right text-gray-800">{money(item.price)}</td>
              <td className="py-4 text-sm text-right font-semibold text-gray-900">{money(lineTotal(item.qty, item.price))}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="flex justify-end mb-12">
        <div className="w-96">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2">
              <span className="text-gray-700">Subtotal:</span>
              <span className="font-semibold text-gray-900">{money(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between py-2">
                <span className="text-gray-700">Discount ({discount}%):</span>
                <span className="font-semibold text-red-600">-{money(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between py-2">
              <span className="text-gray-700">Tax ({taxPercent}%):</span>
              <span className="font-semibold text-gray-900">{money(tax)}</span>
            </div>
            <div className="flex justify-between py-4 border-t-2 border-gray-900 text-xl font-black">
              <span className="text-gray-900">TOTAL:</span>
              <span className="text-gray-900">{money(total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Notes */}
      {notes && (
        <div className="border-t border-gray-300 pt-6">
          <h4 className="text-xs font-bold text-gray-900 mb-2 uppercase tracking-wider">Payment Terms & Notes</h4>
          <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{notes}</p>
        </div>
      )}
    </div>
  );
}

// 3) CREATIVE — Gradient Accents, Playful but Professional
export function CreativeTemplate({ invoice, company, client, items, subtotal, discount, discountAmount, tax, taxPercent, total, notes }) {
  return (
    <div className="bg-white p-12 rounded-2xl overflow-hidden shadow-sm border border-gray-200">
      {/* Gradient Header */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white p-8 -m-12 mb-12 rounded-t-2xl">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-4xl font-bold tracking-tight">{company.name}</h3>
            <p className="whitespace-pre-wrap text-sm mt-3 opacity-95 leading-relaxed">{company.address}</p>
            <div className="text-sm mt-3 opacity-95">{company.email} · {company.phone}</div>
          </div>
          <div className="text-right">
            <h4 className="text-5xl font-extrabold tracking-wider">INVOICE</h4>
            <div className="mt-2 text-sm opacity-90">#{invoice.number}</div>
          </div>
        </div>
      </div>

      {/* Client + Dates */}
      <div className="grid grid-cols-2 gap-12 mb-12">
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border border-purple-100">
          <h4 className="text-xs font-bold text-purple-700 mb-2 uppercase tracking-wider">Bill To</h4>
          <div className="text-2xl font-bold text-gray-900">{client.name}</div>
          <p className="whitespace-pre-wrap text-sm text-gray-700 mt-2 leading-relaxed">{client.address}</p>
          <div className="text-sm text-gray-700 mt-3">
            <div>{client.email}</div>
            <div>{client.phone}</div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-orange-50 to-pink-50 p-6 rounded-xl border border-orange-100 text-sm">
          <div className="flex justify-between mb-3">
            <span className="text-gray-700 font-semibold">Issue Date:</span>
            <span className="text-gray-900">{invoice.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-700 font-semibold">Due Date:</span>
            <span className="text-gray-900">{invoice.dueDate}</span>
          </div>
        </div>
      </div>

      {/* Items */}
      <table className="w-full mb-12">
        <thead>
          <tr className="bg-gradient-to-r from-purple-100 to-pink-100">
            <th className="py-4 px-5 text-left text-xs font-bold text-purple-900 uppercase tracking-wide">Description</th>
            <th className="py-4 px-5 text-center text-xs font-bold text-purple-900 uppercase tracking-wide w-24">Qty</th>
            <th className="py-4 px-5 text-right text-xs font-bold text-purple-900 uppercase tracking-wide w-32">Price</th>
            <th className="py-4 px-5 text-right text-xs font-bold text-purple-900 uppercase tracking-wide w-40">Amount</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={item.id} className="border-b border-purple-100">
              <td className="py-4 px-5 text-sm text-gray-900">{item.description || '-'}</td>
              <td className="py-4 px-5 text-sm text-center text-gray-800">{item.qty}</td>
              <td className="py-4 px-5 text-sm text-right text-gray-800">{money(item.price)}</td>
              <td className="py-4 px-5 text-sm text-right font-semibold text-gray-900">{money(lineTotal(item.qty, item.price))}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="flex justify-end mb-12">
        <div className="w-96">
          <div className="space-y-3 text-sm mb-4">
            <div className="flex justify-between">
              <span className="text-gray-700">Subtotal:</span>
              <span className="font-medium">{money(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-700">Discount ({discount}%):</span>
                <span className="font-medium text-red-600">-{money(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-700">Tax ({taxPercent}%):</span>
              <span className="font-medium">{money(tax)}</span>
            </div>
          </div>
          <div className="flex justify-between text-xl font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 p-5 rounded-xl">
            <span>Total:</span>
            <span>{money(total)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {notes && (
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border border-purple-100">
          <h4 className="text-xs font-bold text-purple-700 mb-2 uppercase tracking-wider">Notes</h4>
          <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{notes}</p>
        </div>
      )}
    </div>
  );
}

// 4) MINIMAL — Ultra Simple, Premium Whitespace
export function MinimalTemplate({ invoice, company, client, items, subtotal, discount, discountAmount, tax, taxPercent, total, notes }) {
  return (
    <div className="bg-white p-12 rounded-2xl">
      {/* Header */}
      <div className="flex justify-between items-start mb-12">
        <div>
          <h3 className="text-2xl font-light text-gray-900 tracking-tight">{company.name}</h3>
          <p className="whitespace-pre-wrap text-xs text-gray-500 mt-2 leading-relaxed">{company.address}</p>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-400 uppercase tracking-widest">Invoice</div>
          <div className="text-3xl font-light text-gray-900">{invoice.number}</div>
        </div>
      </div>

      {/* Meta */}
      <div className="grid grid-cols-3 gap-12 mb-12 text-sm">
        <div>
          <div className="text-gray-400 uppercase tracking-wider mb-2">To</div>
          <div className="font-medium text-gray-900 text-lg">{client.name}</div>
          <p className="whitespace-pre-wrap text-gray-600 mt-2 leading-relaxed">{client.address}</p>
        </div>
        <div>
          <div className="text-gray-400 uppercase tracking-wider mb-2">Date</div>
          <div className="text-gray-900">{invoice.date}</div>
        </div>
        <div>
          <div className="text-gray-400 uppercase tracking-wider mb-2">Due</div>
          <div className="text-gray-900">{invoice.dueDate}</div>
        </div>
      </div>

      {/* Table */}
      <table className="w-full mb-12">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="py-3 text-left text-xs font-normal text-gray-400 uppercase tracking-wider">Item</th>
            <th className="py-3 text-center text-xs font-normal text-gray-400 uppercase tracking-wider w-20">Qty</th>
            <th className="py-3 text-right text-xs font-normal text-gray-400 uppercase tracking-wider w-28">Price</th>
            <th className="py-3 text-right text-xs font-normal text-gray-400 uppercase tracking-wider w-32">Total</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-b border-gray-100">
              <td className="py-4 text-sm text-gray-900">{item.description || '-'}</td>
              <td className="py-4 text-sm text-center text-gray-600">{item.qty}</td>
              <td className="py-4 text-sm text-right text-gray-600">{money(item.price)}</td>
              <td className="py-4 text-sm text-right text-gray-900">{money(lineTotal(item.qty, item.price))}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="flex justify-end mb-12">
        <div className="w-80 space-y-2 text-sm">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span>{money(subtotal)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-gray-600">
              <span>Discount</span>
              <span>-{money(discountAmount)}</span>
            </div>
          )}
          <div className="flex justify-between text-gray-600">
            <span>Tax</span>
            <span>{money(tax)}</span>
          </div>
          <div className="flex justify-between text-2xl font-light text-gray-900 pt-3 mt-2 border-t border-gray-900">
            <span>Total</span>
            <span>{money(total)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {notes && (
        <div className="text-sm text-gray-500 whitespace-pre-wrap leading-relaxed">{notes}</div>
      )}
    </div>
  );
}

// 5) CORPORATE — Navy Executive
export function CorporateTemplate({ invoice, company, client, items, subtotal, discount, discountAmount, tax, taxPercent, total, notes }) {
  return (
    <div className="bg-white p-12 rounded-2xl border border-gray-200 shadow-sm">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-950 to-indigo-800 text-white p-8 -m-12 mb-12 rounded-t-2xl">
        <div className="flex justify-between items-start">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] mb-3 opacity-80">Invoice From</div>
            <h3 className="text-4xl font-bold tracking-tight">{company.name}</h3>
            <p className="whitespace-pre-wrap text-xs mt-3 opacity-90 leading-relaxed">{company.address}</p>
            <div className="text-xs mt-3 opacity-90">{company.email} • {company.phone}</div>
          </div>
          <div className="text-right bg-white text-indigo-900 px-8 py-6 rounded-xl shadow-sm">
            <div className="text-xs uppercase tracking-wider mb-2">Invoice</div>
            <div className="text-3xl font-extrabold">{invoice.number}</div>
          </div>
        </div>
      </div>

      {/* Meta */}
      <div className="grid grid-cols-2 gap-12 mb-12">
        <div className="border-l-4 border-indigo-700 pl-6">
          <div className="text-xs font-semibold text-indigo-900 uppercase tracking-wider mb-3">Bill To</div>
          <div className="text-2xl font-bold text-gray-900">{client.name}</div>
          <p className="whitespace-pre-wrap text-sm text-gray-600 mt-2 leading-relaxed">{client.address}</p>
          <div className="text-sm text-gray-600 mt-3">
            <div>{client.email}</div>
            <div>{client.phone}</div>
          </div>
        </div>
        <div className="bg-gray-50 p-6 rounded-xl">
          <div className="space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600 font-semibold">Invoice Date:</span>
              <span className="text-gray-900">{invoice.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 font-semibold">Due Date:</span>
              <span className="text-gray-900">{invoice.dueDate}</span>
            </div>
            <div className="flex justify-between pt-3 border-t">
              <span className="text-gray-600 font-semibold">Payment Terms:</span>
              <span className="text-gray-900">Net 30</span>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <table className="w-full mb-12">
        <thead>
          <tr className="bg-indigo-900 text-white">
            <th className="py-4 px-5 text-left text-xs font-semibold uppercase tracking-wide">Description</th>
            <th className="py-4 px-5 text-center text-xs font-semibold uppercase tracking-wide w-24">Qty</th>
            <th className="py-4 px-5 text-right text-xs font-semibold uppercase tracking-wide w-32">Unit Price</th>
            <th className="py-4 px-5 text-right text-xs font-semibold uppercase tracking-wide w-40">Line Total</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={item.id} className={`border-b ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
              <td className="py-4 px-5 text-sm text-gray-900">{item.description || '-'}</td>
              <td className="py-4 px-5 text-sm text-center text-gray-900">{item.qty}</td>
              <td className="py-4 px-5 text-sm text-right text-gray-900">{money(item.price)}</td>
              <td className="py-4 px-5 text-sm text-right font-semibold text-gray-900">{money(lineTotal(item.qty, item.price))}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="flex justify-end mb-12">
        <div className="w-[28rem]">
          <div className="bg-gray-50 p-6 rounded-xl space-y-3 text-sm shadow-sm">
            <div className="flex justify-between">
              <span className="text-gray-700">Subtotal:</span>
              <span className="font-semibold">{money(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-700">Discount ({discount}%):</span>
                <span className="font-semibold text-red-600">-{money(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between pb-1">
              <span className="text-gray-700">Tax ({taxPercent}%):</span>
              <span className="font-semibold">{money(tax)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-white bg-indigo-900 p-5 rounded-xl -mx-6 -mb-6">
              <span>Amount Due:</span>
              <span>{money(total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Notes */}
      {notes && (
        <div className="border-t-2 border-indigo-900 pt-6">
          <h4 className="text-xs font-bold text-indigo-900 mb-2 uppercase tracking-wider">Terms & Conditions</h4>
          <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{notes}</p>
        </div>
      )}
    </div>
  );
}

// 6) ELEGANT — Rose Gold, Sophisticated
export function ElegantTemplate({ invoice, company, client, items, subtotal, discount, discountAmount, tax, taxPercent, total, notes }) {
  return (
    <div className="bg-white p-12 rounded-2xl shadow-inner">
      {/* Header */}
      <div className="text-center mb-12 pb-8 border-b border-rose-200">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-5 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
        <h3 className="text-4xl font-serif text-gray-900 tracking-tight">{company.name}</h3>
        <p className="whitespace-pre-wrap text-sm text-gray-600 mt-3 leading-relaxed">{company.address}</p>
        <div className="text-sm text-gray-600 mt-2">{company.email} | {company.phone}</div>
      </div>

      <h4 className="text-center text-3xl font-serif text-rose-700 mb-12 uppercase tracking-[0.25em]">Invoice</h4>

      {/* Meta */}
      <div className="grid grid-cols-2 gap-12 mb-12">
        <div>
          <div className="bg-rose-50 p-8 rounded-xl border border-rose-100">
            <h4 className="text-xs font-semibold text-rose-700 mb-3 uppercase tracking-wider">Billed To</h4>
            <div className="font-serif text-2xl text-gray-900">{client.name}</div>
            <p className="whitespace-pre-wrap text-sm text-gray-600 mt-3 leading-relaxed">{client.address}</p>
            <div className="text-sm text-gray-600 mt-3">
              <div>{client.email}</div>
              <div>{client.phone}</div>
            </div>
          </div>
        </div>
        <div className="space-y-5">
          <div className="flex justify-between items-center pb-4 border-b border-rose-100">
            <span className="text-sm text-gray-600 font-serif">Invoice Number:</span>
            <span className="font-semibold text-gray-900">{invoice.number}</span>
          </div>
          <div className="flex justify-between items-center pb-4 border-b border-rose-100">
            <span className="text-sm text-gray-600 font-serif">Issue Date:</span>
            <span className="text-gray-900">{invoice.date}</span>
          </div>
          <div className="flex justify-between items-center pb-4 border-b border-rose-100">
            <span className="text-sm text-gray-600 font-serif">Due Date:</span>
            <span className="text-gray-900">{invoice.dueDate}</span>
          </div>
        </div>
      </div>

      {/* Table */}
      <table className="w-full mb-12">
        <thead>
          <tr className="border-b-2 border-rose-200">
            <th className="py-4 text-left text-sm font-serif text-rose-700">Description</th>
            <th className="py-4 text-center text-sm font-serif text-rose-700 w-24">Qty</th>
            <th className="py-4 text-right text-sm font-serif text-rose-700 w-32">Rate</th>
            <th className="py-4 text-right text-sm font-serif text-rose-700 w-40">Amount</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-b border-rose-100">
              <td className="py-5 text-sm text-gray-900">{item.description || '-'}</td>
              <td className="py-5 text-sm text-center text-gray-700">{item.qty}</td>
              <td className="py-5 text-sm text-right text-gray-700">{money(item.price)}</td>
              <td className="py-5 text-sm text-right font-semibold text-gray-900">{money(lineTotal(item.qty, item.price))}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="flex justify-end mb-12">
        <div className="w-[28rem] bg-rose-50 p-8 rounded-xl border border-rose-100">
          <div className="space-y-4 text-sm">
            <div className="flex justify-between font-serif">
              <span className="text-gray-700">Subtotal:</span>
              <span className="text-gray-900">{money(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between font-serif">
                <span className="text-gray-700">Discount ({discount}%):</span>
                <span className="text-rose-700">-{money(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between font-serif">
              <span className="text-gray-700">Tax ({taxPercent}%):</span>
              <span className="text-gray-900">{money(tax)}</span>
            </div>
            <div className="flex justify-between text-2xl font-serif pt-4 mt-4 border-t-2 border-rose-300 text-rose-700">
              <span>Total Due:</span>
              <span className="font-bold">{money(total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Notes */}
      {notes && (
        <div className="border-t border-rose-200 pt-8 text-center">
          <p className="text-sm text-gray-600 font-serif italic whitespace-pre-wrap leading-relaxed">{notes}</p>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mx-auto mt-5 text-rose-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
        </div>
      )}
    </div>
  );
}
