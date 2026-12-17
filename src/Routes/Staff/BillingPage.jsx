import { useState } from "react";
import { FaFileAlt, FaPrint } from "react-icons/fa";
import { toast } from "sonner";
const Card = ({
  children,
  className = "",
  style,
  ...props
}) => <div className={`rounded-2xl border border-gray-200 bg-white/90 backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all hover:shadow-[0_6px_28px_rgba(0,0,0,0.1)] ${className} ws-panel`} style={style} {...props}>
    {children}
  </div>;
const CardHeader = ({
  children,
  className = ""
}) => <div className={`flex flex-col space-y-1.5 p-6 ${className}`}>{children}</div>;
const CardTitle = ({
  children,
  className = ""
}) => <h3 className={`text-2xl font-semibold leading-none tracking-tight ${className}`}>{children}</h3>;
const CardContent = ({
  children,
  className = ""
}) => <div className={`p-6 pt-0 ${className}`}>{children}</div>;
const Button = ({
  children,
  className = "",
  ...props
}) => <button className={`inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium px-4 py-2 ${className}`} {...props}>
    {children}
  </button>;
const Input = props => <input className="w-full rounded-md border px-3 py-2 bg-input text-input-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-ring" {...props} />;
export default function BillingPage() {
  const [formData, setFormData] = useState({
    customerName: "",
    tableNumber: "",
    items: "",
    subtotal: "",
    discount: "",
    paymentMode: ""
  });
  const calculateTotal = () => {
    const subtotal = parseFloat(formData.subtotal) || 0;
    const discount = parseFloat(formData.discount) || 0;
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal - discount + tax;
    return {
      tax,
      total
    };
  };
  const handleSubmit = e => {
    e.preventDefault();
    const {
      total
    } = calculateTotal();
    toast.success(`Invoice generated successfully! Total: $${total.toFixed(2)}`, {
      description: `Payment via ${formData.paymentMode}`
    });
  };
  const {
    tax,
    total
  } = calculateTotal();
  return <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight ws-page-title">Billing.</h1>
        <p className="text-muted-foreground">Generate invoices and process payments</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FaFileAlt className="h-5 w-5" />
              Bill Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="customerName" className="text-sm font-medium">Customer Name</label>
                <Input id="customerName" placeholder="Enter customer name" value={formData.customerName} onChange={e => setFormData({
                ...formData,
                customerName: e.target.value
              })} required aria-label="Enter customer name" />
              </div>

              <div className="space-y-2">
                <label htmlFor="tableNumber" className="text-sm font-medium">Table Number</label>
                <Input id="tableNumber" type="number" placeholder="Table #" value={formData.tableNumber} onChange={e => setFormData({
                ...formData,
                tableNumber: e.target.value
              })} required aria-label="Table #" />
              </div>

              <div className="space-y-2">
                <label htmlFor="items" className="text-sm font-medium">Items</label>
                <Input id="items" placeholder="Enter items separated by commas" value={formData.items} onChange={e => setFormData({
                ...formData,
                items: e.target.value
              })} required aria-label="Enter items separated by commas" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="subtotal" className="text-sm font-medium">Subtotal ($)</label>
                  <Input id="subtotal" type="number" step="0.01" placeholder="0.00" value={formData.subtotal} onChange={e => setFormData({
                  ...formData,
                  subtotal: e.target.value
                })} required aria-label="0.00" />
                </div>

                <div className="space-y-2">
                  <label htmlFor="discount" className="text-sm font-medium">Discount ($)</label>
                  <Input id="discount" type="number" step="0.01" placeholder="0.00" value={formData.discount} onChange={e => setFormData({
                  ...formData,
                  discount: e.target.value
                })} aria-label="0.00" />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="paymentMode" className="text-sm font-medium">Payment Mode</label>

                <select id="paymentMode" value={formData.paymentMode} onChange={event => setFormData({
                ...formData,
                paymentMode: event.target.value
              })} className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-black transition" aria-label="Payment mode" required>
                  <option value="">Select payment method</option>
                  <option value="cash">Cash</option>
                  <option value="card">Card</option>
                  <option value="upi">UPI</option>
                  <option value="netbanking">Net Banking</option>
                </select>
              </div>

              <Button type="submit" className="w-full ws-primary">
                <FaPrint className="h-4 w-4 mr-2" />
                Generate Invoice
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Invoice Preview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2 pb-4 border-b">
              <h3 className="font-bold text-xl bg-gradient-warm bg-clip-text text-transparent">
                DineFlow
              </h3>
              <p className="text-sm text-muted-foreground">Invoice Summary</p>
            </div>

            {formData.customerName && <div className="space-y-1">
                <p className="text-sm font-medium">Customer</p>
                <p className="text-sm text-muted-foreground">
                  {formData.customerName}
                </p>
              </div>}

            {formData.tableNumber && <div className="space-y-1">
                <p className="text-sm font-medium">Table Number</p>
                <p className="text-sm text-muted-foreground">
                  #{formData.tableNumber}
                </p>
              </div>}

            {formData.items && <div className="space-y-1">
                <p className="text-sm font-medium">Items</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {formData.items.split(",").map((item, idx) => <li key={idx} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {item.trim()}
                    </li>)}
                </ul>
              </div>}

            <div className="pt-4 border-t space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>${(parseFloat(formData.subtotal) || 0).toFixed(2)}</span>
              </div>
              {formData.discount && <div className="flex justify-between text-sm text-success">
                  <span>Discount</span>
                  <span>-${(parseFloat(formData.discount) || 0).toFixed(2)}</span>
                </div>}
              <div className="flex justify-between text-sm">
                <span>Tax (10%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {formData.paymentMode && <div className="pt-4 border-t">
                <p className="text-sm">
                  Payment via{" "}
                  <span className="font-medium capitalize">
                    {formData.paymentMode}
                  </span>
                </p>
              </div>}
          </CardContent>
        </Card>
      </div>
    </div>;
}
