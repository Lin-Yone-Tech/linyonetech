"use client";

import { useState } from "react";
import Navigation from "@/components/navigation";
import LiveMap from "@/components/live-map";
import SafetyLearning from "@/components/safety-learning";
import AIChat from "@/components/ai-chat";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Shield, 
  Users, 
  MapPin, 
  Heart, 
  BookOpen, 
  MessageCircle,
  AlertTriangle,
  Phone,
  Clock,
  TrendingUp,
  Globe,
  Zap,
  UserPlus,
  LogIn
} from "lucide-react";

interface User {
  id?: string;
  name?: string;
  email?: string;
  role?: "USER" | "VOLUNTEER" | "ORGANIZATION" | "ADMIN";
  avatar?: string;
  isRegistered?: boolean;
}

export default function Home() {
  const [currentLanguage, setCurrentLanguage] = useState<"en" | "my">("en");
  const [user, setUser] = useState<User | null>(null);

  const translations = {
    en: {
      title: "LinYone Tech",
      subtitle: "Communities Supporting Communities Before, During, and After Earthquakes",
      emergencyAlert: "Emergency Alert",
      activeAlerts: "Active Alerts",
      noAlerts: "No active earthquake alerts in your area",
      quickActions: "Quick Actions",
      reportDamage: "Report Damage",
      findShelter: "Find Shelter",
      checkFamily: "Check Family",
      getHelp: "Get Help",
      statistics: "Live Statistics",
      activeVolunteers: "Active Volunteers",
      peopleHelped: "People Helped",
      sheltersOpen: "Shelters Open",
      responseTime: "Avg Response Time",
      recentActivity: "Recent Activity",
      viewAll: "View All",
      emergencyContacts: "Emergency Contacts",
      callEmergency: "Call Emergency Services",
      features: "Key Features",
      realTimeMap: "Real-time Map",
      familyLocator: "Family Locator",
      safetyTraining: "Safety Training",
      aiAssistant: "AI Assistant",
      volunteerNetwork: "Volunteer Network",
      getStarted: "Get Started",
      registerAsUser: "Register as User",
      registerAsVolunteer: "Register as Volunteer",
      login: "Login"
    },
    my: {
      title: "်ိုု",
      subtitle: "ငလျင်မတိုင်မီ၊ တိုင်းတာစဉ်နှင့် ပြီးနောက် အသိုင်းဝန်းများကို ပံ့ပိုးကူညီခြင်း",
      emergencyAlert: "အရေးပေါ်သတိပေးချက်",
      activeAlerts: "သတိပေးချက်များ",
      noAlerts: "သင့်ဒေသတွင် အသက်ရှိငလျင်သတိပေးချက်များမရှိပါ",
      quickActions: "လျင်မြန်သောလုပ်ငန်းများ",
      reportDamage: "ပျက်စီးမှုများအစီရင်ခံရန်",
      findShelter: "ခိုလှုံရာရှာဖွေရန်",
      checkFamily: "မိသားစုစစ်ဆေးရန်",
      getHelp: "အကူအညီတောင်းရန်",
      statistics: "တိုက်ရိုက်ကိန်းဂဏန်းများ",
      activeVolunteers: "အသက်ရှိစေတနာ့ဝန်ထမ်းများ",
      peopleHelped: "ကူညီခဲ့သောလူများ",
      sheltersOpen: "ဖွင့်လှစ်ထားသောခိုလှုံရာများ",
      responseTime: "ပျမ်းမျှတုံ့ပြန်ချိန်",
      recentActivity: "နောက်ဆုံးလှုပ်ရှားမှုများ",
      viewAll: "အားလုံးကြည့်ရန်",
      emergencyContacts: "အရေးပေါ်ဆက်သွယ်ရန်",
      callEmergency: "အရေးပေါ်ဝန်ဆောင်မှုများခေါ်ရန်",
      features: "အဓိကအင်္ဂါရပ်များ",
      realTimeMap: "တိုက်ရိုက်မြေပုံ",
      familyLocator: "မိသားစုရှာဖွေရေး",
      safetyTraining: "လုံခြုံရေးသင်တန်း",
      aiAssistant: "AI အကူအညီ",
      volunteerNetwork: "စေတနာ့ဝန်ထမ်းကွန်ယက်",
      getStarted: "စတင်ရန်",
      registerAsUser: "အသုံးပြုသူအဖြစ်စာရင်းသွင်းရန်",
      registerAsVolunteer: "စေတနာ့ဝန်ထမ်းအဖြစ်စာရင်းသွင်းရန်",
      login: "ဝင်ရောက်ရန်"
    }
  };

  const t = translations[currentLanguage];

  const recentActivities = [
    { id: 1, type: "damage", location: "Yangon", time: "5 min ago", description: "Building damage reported" },
    { id: 2, type: "shelter", location: "Mandalay", time: "15 min ago", description: "New shelter opened" },
    { id: 3, type: "volunteer", location: "Naypyidaw", time: "30 min ago", description: "Volunteer team dispatched" },
    { id: 4, type: "safe", location: "Bago", time: "1 hour ago", description: "Area marked as safe" }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "damage": return AlertTriangle;
      case "shelter": return Heart;
      case "volunteer": return Users;
      case "safe": return Shield;
      default: return MapPin;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "damage": return "text-red-600";
      case "shelter": return "text-green-600";
      case "volunteer": return "text-blue-600";
      case "safe": return "text-yellow-600";
      default: return "text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        currentLanguage={currentLanguage} 
        onLanguageChange={setCurrentLanguage}
        user={user}
      />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 flex items-center justify-center space-x-3">
            <Shield className="h-10 w-10 text-red-600" />
            <span>{t.title}</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Emergency Alert Banner */}
        <Card className="mb-8 border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="h-6 w-6 text-red-600" />
                <div>
                  <h3 className="font-semibold text-red-900">{t.emergencyAlert}</h3>
                  <p className="text-red-700">{t.noAlerts}</p>
                </div>
              </div>
              <Badge variant="destructive">0 {t.activeAlerts}</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{t.quickActions}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button 
              variant="outline" 
              className="h-20 flex flex-col space-y-2 hover:bg-red-50"
              onClick={() => window.location.href = "/map"}
            >
              <AlertTriangle className="h-6 w-6 text-red-600" />
              <span className="text-sm">{t.reportDamage}</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-20 flex flex-col space-y-2 hover:bg-green-50"
              onClick={() => window.location.href = "/map"}
            >
              <MapPin className="h-6 w-6 text-green-600" />
              <span className="text-sm">{t.findShelter}</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-20 flex flex-col space-y-2 hover:bg-blue-50"
              onClick={() => window.location.href = "/family"}
              disabled={!user}
            >
              <Users className="h-6 w-6 text-blue-600" />
              <span className="text-sm">{t.checkFamily}</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-20 flex flex-col space-y-2 hover:bg-purple-50"
              onClick={() => window.location.href = "/chat"}
            >
              <MessageCircle className="h-6 w-6 text-purple-600" />
              <span className="text-sm">{t.getHelp}</span>
            </Button>
          </div>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="map" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="map" className="flex items-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span className="hidden sm:inline">Live Map</span>
            </TabsTrigger>
            <TabsTrigger value="learning" className="flex items-center space-x-2">
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Learning</span>
            </TabsTrigger>
            <TabsTrigger value="chat" className="flex items-center space-x-2">
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">AI Chat</span>
            </TabsTrigger>
            <TabsTrigger value="statistics" className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4" />
              <span className="hidden sm:inline">Statistics</span>
            </TabsTrigger>
            <TabsTrigger value="features" className="flex items-center space-x-2">
              <Zap className="h-4 w-4" />
              <span className="hidden sm:inline">Features</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="map" className="mt-6">
            <LiveMap currentLanguage={currentLanguage} user={user} />
          </TabsContent>

          <TabsContent value="learning" className="mt-6">
            <SafetyLearning currentLanguage={currentLanguage} user={user} />
          </TabsContent>

          <TabsContent value="chat" className="mt-6">
            <AIChat currentLanguage={currentLanguage} user={user} />
          </TabsContent>

          <TabsContent value="statistics" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <Card>
                <CardContent className="p-4 text-center">
                  <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">247</div>
                  <div className="text-sm text-gray-600">{t.activeVolunteers}</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Heart className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">1,842</div>
                  <div className="text-sm text-gray-600">{t.peopleHelped}</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Shield className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">43</div>
                  <div className="text-sm text-gray-600">{t.sheltersOpen}</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">12 min</div>
                  <div className="text-sm text-gray-600">{t.responseTime}</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{t.recentActivity}</span>
                  <Button variant="outline" size="sm">{t.viewAll}</Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => {
                    const Icon = getActivityIcon(activity.type);
                    return (
                      <div key={activity.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                        <Icon className={`h-5 w-5 ${getActivityColor(activity.type)}`} />
                        <div className="flex-1">
                          <p className="font-medium text-sm">{activity.description}</p>
                          <p className="text-xs text-gray-500">{activity.location} • {activity.time}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="features" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <Globe className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{t.realTimeMap}</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Live tracking of earthquake events, safe zones, and volunteer movements
                  </p>
                  <Button variant="outline" size="sm">Learn More</Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{t.familyLocator}</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Keep track of family members and receive safety notifications
                  </p>
                  <Button variant="outline" size="sm">Learn More</Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <BookOpen className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{t.safetyTraining}</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Interactive modules for first aid, CPR, and earthquake safety
                  </p>
                  <Button variant="outline" size="sm">Learn More</Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <MessageCircle className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{t.aiAssistant}</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    24/7 AI-powered support in Burmese and English
                  </p>
                  <Button variant="outline" size="sm">Learn More</Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <Heart className="h-12 w-12 text-red-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{t.volunteerNetwork}</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Connect with trained volunteers and organizations
                  </p>
                  <Button variant="outline" size="sm">Learn More</Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <Phone className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{t.emergencyContacts}</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Quick access to emergency services and hotlines
                  </p>
                  <Button variant="outline" size="sm">{t.callEmergency}</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Get Started Section */}
        {!user && (
          <Card className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{t.getStarted}</h2>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Join our community platform to access all features including family locator, safety training, and real-time emergency alerts.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" onClick={() => window.location.href = "/register"}>
                  <UserPlus className="h-4 w-4 mr-2" />
                  {t.registerAsUser}
                </Button>
                <Button variant="outline" size="lg" onClick={() => window.location.href = "/register?volunteer=true"}>
                  <Heart className="h-4 w-4 mr-2" />
                  {t.registerAsVolunteer}
                </Button>
                <Button variant="ghost" size="lg" onClick={() => window.location.href = "/login"}>
                  <LogIn className="h-4 w-4 mr-2" />
                  {t.login}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}