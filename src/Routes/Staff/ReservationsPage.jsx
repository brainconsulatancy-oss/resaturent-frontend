import { useState } from "react";
import { FaUsers, FaClock, FaTimes, FaCheckCircle } from "react-icons/fa";

// Local lightweight Card/Button implementations (inlined per-page)
const Card = ({
  children,
  className = "",
  style,
  ...props
}) => <div className={`bg-white rounded-2xl ${className} ws-panel`} style={style} {...props}>
    {children}
  </div>;
const CardContent = ({
  children,
  className = ""
}) => <div className={className}>{children}</div>;
const Button = ({
  children,
  className = "",
  ...props
}) => <button className={`px-4 py-2 rounded ${className}`} {...props}>
    {children}
  </button>;
const initialTables = [{
  id: 1,
  number: 1,
  capacity: 2,
  status: "Available"
}, {
  id: 2,
  number: 2,
  capacity: 4,
  status: "Reserved",
  reservationTime: "12:00 PM",
  guestName: "Alice Johnson"
}, {
  id: 3,
  number: 3,
  capacity: 2,
  status: "Occupied"
}, {
  id: 4,
  number: 4,
  capacity: 6,
  status: "Available"
}, {
  id: 5,
  number: 5,
  capacity: 4,
  status: "Occupied"
}, {
  id: 6,
  number: 6,
  capacity: 2,
  status: "Available"
}, {
  id: 7,
  number: 7,
  capacity: 8,
  status: "Reserved",
  reservationTime: "1:30 PM",
  guestName: "Bob Williams"
}, {
  id: 8,
  number: 8,
  capacity: 4,
  status: "Available"
}, {
  id: 9,
  number: 9,
  capacity: 2,
  status: "Occupied"
}, {
  id: 10,
  number: 10,
  capacity: 4,
  status: "Available"
}, {
  id: 11,
  number: 11,
  capacity: 6,
  status: "Reserved",
  reservationTime: "2:00 PM",
  guestName: "Carol Davis"
}, {
  id: 12,
  number: 12,
  capacity: 2,
  status: "Available"
}];
export default function ReservationsPage() {
  const [tables, setTables] = useState(initialTables);

  // FIXED — SOLID COLORS (NO TRANSPARENCY)
  const getStatusColor = status => {
    switch (status) {
      case "Available":
        return "bg-[#e9ecde]/60 border-[#a8b597] text-[#24382c]";
      case "Reserved":
        return "bg-[#e1e8e2]/70 border-[#9cb1a3] text-[#24382c]";
      case "Occupied":
        return "bg-[#f1ded3]/60 border-[#d6b3a1] text-[#24382c]";
    }
  };
  const getStatusIcon = status => {
    switch (status) {
      case "Available":
        return <FaCheckCircle className="h-4 w-4 text-[#526a43]" />;
      case "Reserved":
        return <FaClock className="h-4 w-4 text-[#4c695e]" />;
      case "Occupied":
        return <FaUsers className="h-4 w-4 text-[#a14532]" />;
    }
  };
  const toggleTableStatus = tableId => {
    setTables(tables.map(table => {
      if (table.id === tableId) {
        const statusCycle = {
          Available: "Reserved",
          Reserved: "Occupied",
          Occupied: "Available"
        };
        return {
          ...table,
          status: statusCycle[table.status]
        };
      }
      return table;
    }));
  };
  const cancelReservation = tableId => {
    setTables(tables.map(table => {
      if (table.id === tableId && table.status === "Reserved") {
        return {
          ...table,
          status: "Available",
          reservationTime: undefined,
          guestName: undefined
        };
      }
      return table;
    }));
  };
  const availableCount = tables.filter(t => t.status === "Available").length;
  const reservedCount = tables.filter(t => t.status === "Reserved").length;
  const occupiedCount = tables.filter(t => t.status === "Occupied").length;
  return <div className="space-y-6 animate-fade-in">

      {/* PAGE HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-warm bg-clip-text text-black-100 ws-page-title">A seat for everyone.</h1>
          <p className="text-muted-foreground">Manage table reservations and availability</p>
        </div>
      </div>

      {/* TOP 3 CARDS — FIXED, SOLID COLORS */}
      <div className="grid gap-4 sm:grid-cols-3 ws-stats">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Available</p>
                <p className="text-3xl font-bold text-green-700">{availableCount}</p>
              </div>
              <div className="h-14 w-14 rounded-full bg-green-200 flex items-center justify-center">
                <FaCheckCircle className="h-7 w-7 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Reserved</p>
                <p className="text-3xl font-bold text-blue-700">{reservedCount}</p>
              </div>
              <div className="h-14 w-14 rounded-full bg-blue-200 flex items-center justify-center">
                <FaClock className="h-7 w-7 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Occupied</p>
                <p className="text-3xl font-bold text-red-700">{occupiedCount}</p>
              </div>
              <div className="h-14 w-14 rounded-full bg-red-200 flex items-center justify-center">
                <FaUsers className="h-7 w-7 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* TABLE GRID */}
      <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {tables.map((table, index) => <Card key={table.id} className={`relative cursor-pointer border ${getStatusColor(table.status)} transition-colors`} style={{
        animationDelay: `${index * 30}ms`
      }} onClick={() => toggleTableStatus(table.id)}>
            <div className="absolute top-0 right-0 p-2">
              {getStatusIcon(table.status)}
            </div>

            <CardContent className="p-6">
              <div className="space-y-4">

                <div className="flex items-center justify-between">
                  <h3 className="text-3xl font-bold">T{table.number}</h3>
                  <div className="flex items-center gap-1.5 text-base font-semibold px-3 py-1 bg-white rounded-full border ws-panel">
                    <FaUsers className="h-4 w-4" />
                    <span>{table.capacity}</span>
                  </div>
                </div>

                {/* STATUS BADGE FIXED (SOLID WHITE) */}
                <span className="font-semibold text-xs px-3 py-1 bg-white rounded-full border text-gray-800">
                  {table.status}
                </span>

                {/* RESERVED DETAILS */}
                {table.status === "Reserved" && table.reservationTime && <div className="space-y-2 text-sm pt-2 border-t-2 border-dashed border-current/20">
                    <div className="flex items-center gap-2 font-medium">
                      <FaClock className="h-4 w-4" />
                      <span>{table.reservationTime}</span>
                    </div>

                    <div className="font-bold text-base">{table.guestName}</div>

                    <Button size="sm" variant="destructive" className="w-full mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#a14532] text-[#fcfaf4] hover:bg-[#8c3827] text-xs font-medium py-2" onClick={e => {
                e.stopPropagation();
                cancelReservation(table.id);
              }}>
                      <FaTimes className="h-4 w-4 mr-1" />
                      Cancel Reservation
                    </Button>
                  </div>}
              </div>
            </CardContent>
          </Card>)}
      </div>
    </div>;
}
