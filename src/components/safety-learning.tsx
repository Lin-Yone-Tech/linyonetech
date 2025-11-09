"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BookOpen, 
  Award, 
  Clock, 
  Users, 
  CheckCircle, 
  Lock,
  Play,
  Heart,
  Shield,
  Zap,
  Target
} from "lucide-react";

interface SafetyModule {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  duration: number;
  isLocked: boolean;
  isCompleted: boolean;
  score?: number;
  badge?: string;
  progress?: number;
}

interface SafetyLearningProps {
  currentLanguage: "en" | "my";
  user?: {
    id?: string;
    role?: string;
    isRegistered?: boolean;
  } | null;
}

const translations = {
  en: {
    title: "Safety Learning Modules",
    modules: "Modules",
    badges: "Badges",
    progress: "Progress",
    start: "Start",
    continue: "Continue",
    completed: "Completed",
    locked: "Locked for registered users",
    duration: "Duration",
    difficulty: "Difficulty",
    score: "Score",
    certificate: "Certificate",
    share: "Share",
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
    categories: {
      firstAid: "First Aid",
      cpr: "CPR",
      earthquake: "Earthquake Safety",
      fire: "Fire Safety",
      mental: "Mental Health",
      evacuation: "Evacuation"
    },
    moduleDescriptions: {
      firstAid: "Learn basic first aid techniques for emergency situations",
      cpr: "Master CPR techniques to save lives during cardiac emergencies",
      earthquake: "Essential earthquake safety procedures and preparedness",
      fire: "Fire prevention and response strategies",
      mental: "Coping strategies for post-disaster mental health",
      evacuation: "Safe evacuation procedures and emergency planning"
    }
  },
  my: {
    title: "လုံခြုံရေးသင်ခန်းစာများ",
    modules: "သင်ခန်းစာများ",
    badges: "ဂုဏ်ထူးဆောင်ဘွဲ့များ",
    progress: "အကြိုတင်ပြင်ဆင်မှု",
    start: "စတင်ရန်",
    continue: "ဆက်လက်လုပ်ရန်",
    completed: "ပြီးမြောက်ပြီး",
    locked: "စာရင်းသွင်းထားသောအသုံးပြုသူများအတွက် ပိတ်ထားသည်",
    duration: "ကြာမြင့်ချိန်",
    difficulty: "ခက်ခဲမှု",
    score: "ရမှတ်",
    certificate: "အသိအမှတ်ပြုလက်မှတ်",
    share: "မျှဝေရန်",
    beginner: "အခြေခံ",
    intermediate: "အလယ်အလတ်",
    advanced: "အဆင့်မြင့်",
    categories: {
      firstAid: "အရေးပေါ်ကယ်ဆယ်ရေး",
      cpr: "စိတ်ချောက်ချားကယ်ဆယ်ရေး",
      earthquake: "ငလျင်လုံခြုံရေး",
      fire: "မီးလုံခြုံရေး",
      mental: "စိတ်ကျန်းမာရေး",
      evacuation: "ရွေ့ပြောင်းရေး"
    },
    moduleDescriptions: {
      firstAid: "အရေးပေါ်အခြေအနေများအတွက် အခြေခံပထမအကူအညီပေးနည်းများကို သင်ယူပါ",
      cpr: "နှလုံးခုန်ရပ်သွားသောအရေးပေါ်အခြေအနေများတွင် အသက်ကယ်ဆယ်ရန် CPR နည်းစနစ်များကို တတ်ကျွမ်းပါ",
      earthquake: "အရေးကြီးသောငလျင်လုံခြုံရေးလုပ်ထုံးလုပ်နည်းများနှင့် အကြိုတင်ပြင်ဆင်မှုများ",
      fire: "မီးကာကွယ်ရေးနှင့် တုံ့ပြန်ရေးမဟာဗျူဟာများ",
      mental: "ဘေးအန္တရာယ်ပြီးနောက် စိတ်ကျန်းမာရေးကို ကိုင်တွယ်ရန်နည်းလမ်းများ",
      evacuation: "လုံခြုံသောရွေ့ပြောင်းရေးလုပ်ထုံးလုပ်နည်းများနှင့် အရေးပေါ်အစီအစဉ်များ"
    }
  }
};

export default function SafetyLearning({ currentLanguage, user }: SafetyLearningProps) {
  const [selectedModule, setSelectedModule] = useState<SafetyModule | null>(null);
  const t = translations[currentLanguage];

  const modules: SafetyModule[] = [
    {
      id: "1",
      title: "Basic First Aid",
      description: t.moduleDescriptions.firstAid,
      category: "firstAid",
      difficulty: "BEGINNER",
      duration: 30,
      isLocked: !user?.isRegistered,
      isCompleted: false,
      progress: user?.isRegistered ? 0 : undefined
    },
    {
      id: "2",
      title: "CPR Techniques",
      description: t.moduleDescriptions.cpr,
      category: "cpr",
      difficulty: "INTERMEDIATE",
      duration: 45,
      isLocked: !user?.isRegistered,
      isCompleted: false,
      progress: user?.isRegistered ? 0 : undefined
    },
    {
      id: "3",
      title: "Earthquake Safety",
      description: t.moduleDescriptions.earthquake,
      category: "earthquake",
      difficulty: "BEGINNER",
      duration: 25,
      isLocked: false,
      isCompleted: false,
      progress: 0
    },
    {
      id: "4",
      title: "Fire Prevention",
      description: t.moduleDescriptions.fire,
      category: "fire",
      difficulty: "BEGINNER",
      duration: 20,
      isLocked: !user?.isRegistered,
      isCompleted: false,
      progress: user?.isRegistered ? 0 : undefined
    },
    {
      id: "5",
      title: "Mental Health Support",
      description: t.moduleDescriptions.mental,
      category: "mental",
      difficulty: "INTERMEDIATE",
      duration: 35,
      isLocked: !user?.isRegistered,
      isCompleted: false,
      progress: user?.isRegistered ? 0 : undefined
    },
    {
      id: "6",
      title: "Evacuation Planning",
      description: t.moduleDescriptions.evacuation,
      category: "evacuation",
      difficulty: "ADVANCED",
      duration: 40,
      isLocked: !user?.isRegistered,
      isCompleted: false,
      progress: user?.isRegistered ? 0 : undefined
    }
  ];

  const badges = [
    { id: "1", name: "First Responder", icon: Heart, color: "bg-red-500", unlocked: false },
    { id: "2", name: "Safety Expert", icon: Shield, color: "bg-blue-500", unlocked: false },
    { id: "3", name: "Quick Learner", icon: Zap, color: "bg-yellow-500", unlocked: false },
    { id: "4", name: "Hero", icon: Target, color: "bg-green-500", unlocked: false }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "BEGINNER": return "text-green-600";
      case "INTERMEDIATE": return "text-yellow-600";
      case "ADVANCED": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "firstAid": return Heart;
      case "cpr": return Shield;
      case "earthquake": return Zap;
      case "fire": return Target;
      case "mental": return Heart;
      case "evacuation": return Shield;
      default: return BookOpen;
    }
  };

  const completedModules = modules.filter(m => m.isCompleted).length;
  const totalProgress = (completedModules / modules.length) * 100;

  return (
    <div className="w-full max-w-7xl mx-auto p-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="h-5 w-5 text-blue-600" />
            <span>{t.title}</span>
          </CardTitle>
          
          {/* Progress Overview */}
          <div className="mt-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">{t.progress}</span>
              <span className="text-sm text-gray-600">{completedModules}/{modules.length} {t.modules}</span>
            </div>
            <Progress value={totalProgress} className="h-2" />
          </div>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="modules" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="modules">{t.modules}</TabsTrigger>
              <TabsTrigger value="badges">{t.badges}</TabsTrigger>
            </TabsList>
            
            <TabsContent value="modules" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {modules.map((module) => {
                  const Icon = getCategoryIcon(module.category);
                  return (
                    <Card key={module.id} className={`hover:shadow-md transition-shadow ${module.isLocked ? 'opacity-75' : ''}`}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <Icon className="h-5 w-5 text-blue-600" />
                            <span className="font-medium text-sm">{module.title}</span>
                          </div>
                          {module.isLocked && <Lock className="h-4 w-4 text-gray-400" />}
                          {module.isCompleted && <CheckCircle className="h-4 w-4 text-green-600" />}
                        </div>
                        
                        <p className="text-xs text-gray-600 mb-3">{module.description}</p>
                        
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                          <span className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{module.duration} min</span>
                          </span>
                          <span className={getDifficultyColor(module.difficulty)}>
                            {t[module.difficulty.toLowerCase() as keyof typeof t]}
                          </span>
                        </div>
                        
                        {module.progress !== undefined && (
                          <div className="mb-3">
                            <Progress value={module.progress} className="h-1" />
                          </div>
                        )}
                        
                        <div className="flex justify-between items-center">
                          <Badge variant="outline" className="text-xs">
                            {t.categories[module.category as keyof typeof t.categories]}
                          </Badge>
                          
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                size="sm" 
                                disabled={module.isLocked}
                                onClick={() => setSelectedModule(module)}
                              >
                                {module.isLocked ? (
                                  <Lock className="h-3 w-3 mr-1" />
                                ) : module.isCompleted ? (
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                ) : module.progress && module.progress > 0 ? (
                                  <Play className="h-3 w-3 mr-1" />
                                ) : (
                                  <Play className="h-3 w-3 mr-1" />
                                )}
                                {module.isLocked ? t.locked : 
                                 module.isCompleted ? t.completed :
                                 module.progress && module.progress > 0 ? t.continue : t.start}
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>{module.title}</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <p className="text-gray-600">{module.description}</p>
                                
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="flex items-center space-x-2">
                                    <Clock className="h-4 w-4 text-gray-500" />
                                    <span className="text-sm">{t.duration}: {module.duration} {currentLanguage === "en" ? "minutes" : "မိနစ်"}</span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <Target className="h-4 w-4 text-gray-500" />
                                    <span className="text-sm">{t.difficulty}: {t[module.difficulty.toLowerCase() as keyof typeof t]}</span>
                                  </div>
                                </div>
                                
                                {module.isLocked ? (
                                  <div className="text-center py-8">
                                    <Lock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                    <p className="text-gray-600 mb-4">{t.locked}</p>
                                    <Button>Register to Unlock</Button>
                                  </div>
                                ) : (
                                  <div className="text-center py-8">
                                    <Play className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                                    <Button size="lg">Start Learning</Button>
                                  </div>
                                )}
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>
            
            <TabsContent value="badges" className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {badges.map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <Card key={badge.id} className={`text-center ${badge.unlocked ? '' : 'opacity-50'}`}>
                      <CardContent className="p-4">
                        <div className={`w-16 h-16 ${badge.color} rounded-full flex items-center justify-center mx-auto mb-2 ${badge.unlocked ? '' : 'bg-gray-300'}`}>
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="font-medium text-sm">{badge.name}</h3>
                        {badge.unlocked && (
                          <Button variant="outline" size="sm" className="mt-2">
                            {t.share}
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}