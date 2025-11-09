"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  MapPin, 
  Plus, 
  AlertTriangle, 
  Shield, 
  Home,
  Camera,
  Navigation,
  Filter,
  RefreshCw
} from "lucide-react";

interface Pin {
  id: string;
  latitude: number;
  longitude: number;
  type: "DAMAGED_LOCATION" | "SAFE_ZONE" | "SHELTER";
  description?: string;
  imageUrl?: string;
  status: "PENDING" | "CONFIRMED" | "COMPLETED" | "REJECTED";
  createdAt: string;
  createdBy?: string;
}

interface LiveMapProps {
  currentLanguage: "en" | "my";
  user?: {
    id?: string;
    role?: string;
    name?: string;
  } | null;
}

const translations = {
  en: {
    title: "Live Earthquake Map",
    addPin: "Add Pin",
    damagedLocation: "Damaged Location",
    safeZone: "Safe Zone",
    shelter: "Shelter",
    pending: "Pending",
    confirmed: "Confirmed",
    completed: "Completed",
    rejected: "Rejected",
    description: "Description",
    uploadImage: "Upload Image",
    submit: "Submit",
    cancel: "Cancel",
    filter: "Filter",
    allPins: "All Pins",
    myLocation: "My Location",
    refresh: "Refresh",
    verified: "Verified",
    volunteersEnRoute: "Volunteers en route",
    viewDetails: "View Details"
  },
  my: {
    title: "တိုက်ရိုက်ငလျင်းမြေပုံ",
    addPin: "ပင်ထည့်ရန်",
    damagedLocation: "ပျက်စီးသောနေရာ",
    safeZone: "လုံခြုံရာဇုန်",
    shelter: "ခိုလှုံရာ",
    pending: "စောင့်ဆိုင်းဆဲ",
    confirmed: "အတည်ပြုပြီး",
    completed: "ပြီးမြောက်ပြီး",
    rejected: "ငြင်းပယ်ပြီး",
    description: "ဖော်ပြချက်",
    uploadImage: "ပုံတင်ရန်",
    submit: "တင်ရန်",
    cancel: "ပယ်ဖျက်ရန်",
    filter: "စိစစ်ရန်",
    allPins: "ပင်အားလုံး",
    myLocation: "ကျွန်ုပ်၏တည်နေရာ",
    refresh: "ပြန်လည်ဆန်းသစ်ရန်",
    verified: "အတည်ပြုပြီး",
    volunteersEnRoute: "စေတနာ့ဝန်ထမ်းများလာနေပါသည်",
    viewDetails: "အသေးစိတ်ကြည့်ရှုရန်"
  }
};

export default function LiveMap({ currentLanguage, user }: LiveMapProps) {
  const [pins, setPins] = useState<Pin[]>([]);
  const [filter, setFilter] = useState<string>("all");
  const [isAddingPin, setIsAddingPin] = useState(false);
  const [newPin, setNewPin] = useState({
    type: "DAMAGED_LOCATION" as const,
    description: "",
    latitude: 0,
    longitude: 0
  });
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const t = translations[currentLanguage];

  useEffect(() => {
    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error("Error getting location:", error);
        }
      );
    }

    // Load sample pins (in real app, this would come from API)
    const samplePins: Pin[] = [
      {
        id: "1",
        latitude: 16.8409,
        longitude: 96.1735,
        type: "DAMAGED_LOCATION",
        description: "Building collapsed, people trapped",
        status: "PENDING",
        createdAt: new Date().toISOString()
      },
      {
        id: "2",
        latitude: 16.8509,
        longitude: 96.1835,
        type: "SAFE_ZONE",
        description: "Open field, safe from debris",
        status: "CONFIRMED",
        createdAt: new Date().toISOString()
      },
      {
        id: "3",
        latitude: 16.8309,
        longitude: 96.1635,
        type: "SHELTER",
        description: "Emergency shelter with supplies",
        status: "COMPLETED",
        createdAt: new Date().toISOString()
      }
    ];
    setPins(samplePins);
  }, []);

  const getPinIcon = (type: string, status: string) => {
    const baseIcon = type === "DAMAGED_LOCATION" ? AlertTriangle : 
                    type === "SAFE_ZONE" ? Shield : Home;
    
    const colorClass = status === "PENDING" ? "text-yellow-600" :
                      status === "CONFIRMED" ? "text-green-600" :
                      status === "COMPLETED" ? "text-blue-600" : "text-red-600";
    
    return { icon: baseIcon, colorClass };
  };

  const getStatusBadge = (status: string) => {
    const variant = status === "PENDING" ? "secondary" :
                   status === "CONFIRMED" ? "default" :
                   status === "COMPLETED" ? "outline" : "destructive";
    
    return (
      <Badge variant={variant} className="text-xs">
        {t[status.toLowerCase() as keyof typeof t]}
      </Badge>
    );
  };

  const filteredPins = pins.filter(pin => 
    filter === "all" || pin.type === filter || pin.status === filter
  );

  const handleAddPin = () => {
    if (!userLocation) {
      alert("Please enable location services to add pins");
      return;
    }

    const pin: Pin = {
      id: Date.now().toString(),
      latitude: userLocation.lat,
      longitude: userLocation.lng,
      type: newPin.type,
      description: newPin.description,
      status: user?.role === "VOLUNTEER" ? "CONFIRMED" : "PENDING",
      createdAt: new Date().toISOString(),
      createdBy: user?.id
    };

    setPins([...pins, pin]);
    setIsAddingPin(false);
    setNewPin({ type: "DAMAGED_LOCATION", description: "", latitude: 0, longitude: 0 });
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-red-600" />
              <span>{t.title}</span>
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-40">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.allPins}</SelectItem>
                  <SelectItem value="DAMAGED_LOCATION">{t.damagedLocation}</SelectItem>
                  <SelectItem value="SAFE_ZONE">{t.safeZone}</SelectItem>
                  <SelectItem value="SHELTER">{t.shelter}</SelectItem>
                  <SelectItem value="PENDING">{t.pending}</SelectItem>
                  <SelectItem value="CONFIRMED">{t.confirmed}</SelectItem>
                  <SelectItem value="COMPLETED">{t.completed}</SelectItem>
                </SelectContent>
              </Select>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.location.reload()}
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                {t.refresh}
              </Button>

              {user && (
                <Dialog open={isAddingPin} onOpenChange={setIsAddingPin}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      {t.addPin}
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{t.addPin}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="pin-type">Pin Type</Label>
                        <Select value={newPin.type} onValueChange={(value: any) => setNewPin({...newPin, type: value})}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="DAMAGED_LOCATION">{t.damagedLocation}</SelectItem>
                            <SelectItem value="SAFE_ZONE">{t.safeZone}</SelectItem>
                            <SelectItem value="SHELTER">{t.shelter}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="description">{t.description}</Label>
                        <Textarea
                          id="description"
                          value={newPin.description}
                          onChange={(e) => setNewPin({...newPin, description: e.target.value})}
                          placeholder="Describe the situation..."
                        />
                      </div>
                      
                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" onClick={() => setIsAddingPin(false)}>
                          {t.cancel}
                        </Button>
                        <Button onClick={handleAddPin}>
                          {t.submit}
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          {/* Map Container */}
          <div className="relative bg-gray-100 rounded-lg h-96 mb-4 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-blue-50">
              {/* Map placeholder - in real app, integrate with map library */}
              <div className="absolute top-4 left-4 bg-white rounded-lg shadow-md p-2 z-10">
                <Button variant="outline" size="sm" className="flex items-center space-x-1">
                  <Navigation className="h-4 w-4" />
                  <span>{t.myLocation}</span>
                </Button>
              </div>
              
              {/* Pins on map */}
              {filteredPins.map((pin) => {
                const { icon: Icon, colorClass } = getPinIcon(pin.type, pin.status);
                return (
                  <div
                    key={pin.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2"
                    style={{
                      left: `${((pin.longitude - 96.1) / 0.1) * 100}%`,
                      top: `${((16.9 - pin.latitude) / 0.1) * 100}%`
                    }}
                  >
                    <div className="relative group">
                      <Icon className={`h-6 w-6 ${colorClass} cursor-pointer hover:scale-110 transition-transform`} />
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="bg-white rounded-lg shadow-lg p-2 w-48">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-medium">
                              {pin.type === "DAMAGED_LOCATION" ? t.damagedLocation :
                               pin.type === "SAFE_ZONE" ? t.safeZone : t.shelter}
                            </span>
                            {getStatusBadge(pin.status)}
                          </div>
                          {pin.description && (
                            <p className="text-xs text-gray-600 mb-1">{pin.description}</p>
                          )}
                          <Button variant="ghost" size="sm" className="text-xs p-0 h-auto">
                            {t.viewDetails}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              
              {userLocation && (
                <div
                  className="absolute transform -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${((userLocation.lng - 96.1) / 0.1) * 100}%`,
                    top: `${((16.9 - userLocation.lat) / 0.1) * 100}%`
                  }}
                >
                  <div className="h-4 w-4 bg-blue-600 rounded-full border-2 border-white shadow-lg animate-pulse" />
                </div>
              )}
            </div>
          </div>

          {/* Pins List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPins.map((pin) => {
              const { icon: Icon, colorClass } = getPinIcon(pin.type, pin.status);
              return (
                <Card key={pin.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <Icon className={`h-5 w-5 ${colorClass}`} />
                        <span className="font-medium text-sm">
                          {pin.type === "DAMAGED_LOCATION" ? t.damagedLocation :
                           pin.type === "SAFE_ZONE" ? t.safeZone : t.shelter}
                        </span>
                      </div>
                      {getStatusBadge(pin.status)}
                    </div>
                    
                    {pin.description && (
                      <p className="text-sm text-gray-600 mb-2">{pin.description}</p>
                    )}
                    
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Lat: {pin.latitude.toFixed(4)}, Lng: {pin.longitude.toFixed(4)}</span>
                      <span>{new Date(pin.createdAt).toLocaleTimeString()}</span>
                    </div>
                    
                    {pin.status === "CONFIRMED" && (
                      <div className="mt-2 text-xs text-blue-600">
                        {t.volunteersEnRoute}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}