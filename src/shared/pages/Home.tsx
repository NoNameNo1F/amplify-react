import {
  Tabs,
  TabsContent,
  TabsContents,
  TabsList,
  TabsTrigger,
} from "@/shared/components/ui/shadcn-io/tabs";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/components/ui/sheet";

// import { Calendar } from "lucide-react";
import * as React from "react";
import { Button } from "../components/ui/button";
import { Dialog, DialogContent } from "../components/ui/dialog";
// import HomeCalendar from "./home/HomeCalendar";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { useState } from "react";
import { Calendar } from "../components/ui/calendar";
import { Textarea } from "../components/ui/textarea";
import HomeSubTabMainPage from "./home/HomeSubTabMain";
import SubTabDemoCalendarPage from "./home/SubTabCalendar";

function HomePage() {
  const [value, setValue] = useState("tab1");
  const [isRightSidebarOpen, setRightSidebarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isBoardListOpen, setBoardListOpen] = useState(false);

  //INFO: TEST SHEET
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
  };
  return (
    <div className="space-y-4 relative">
      {/* Right Sidebar Trigger */}
      <div className="flex justify-end pr-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button>Add New Task</Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[400px] sm:w-[320px] p-2">
            <SheetHeader>
              <SheetTitle>Create new project</SheetTitle>
              <SheetDescription>
                Set up your project details. Click save when you're ready to get
                started.
              </SheetDescription>
            </SheetHeader>
            <form onSubmit={handleSubmit} className="space-y-2 p-2">
              <div className="space-y-2">
                <Label htmlFor="project-name">Project name</Label>
                <Input
                  id="project-name"
                  placeholder="My awesome project"
                  required
                />
              </div>
              <div className="space-2 m-4">
                <Calendar
                  mode="single"
                  selected={selectedDate || undefined}
                  onSelect={(date) => setSelectedDate(date || null)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Tell us what this project is about..."
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="framework">Framework</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a framework" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="next">Next.js</SelectItem>
                    <SelectItem value="react">React</SelectItem>
                    <SelectItem value="vue">Vue.js</SelectItem>
                    <SelectItem value="svelte">Svelte</SelectItem>
                    <SelectItem value="astro">Astro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="visibility">Visibility</Label>
                  <Select defaultValue="private">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">🌍 Public</SelectItem>
                      <SelectItem value="private">🔒 Private</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="template">Template</Label>
                  <Select defaultValue="blank">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="blank">Blank</SelectItem>
                      <SelectItem value="blog">Blog</SelectItem>
                      <SelectItem value="ecommerce">E-commerce</SelectItem>
                      <SelectItem value="dashboard">Dashboard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <SheetFooter>
                <SheetClose asChild>
                  <Button variant="outline">Cancel</Button>
                </SheetClose>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Creating..." : "Create project"}
                </Button>
              </SheetFooter>
            </form>
          </SheetContent>
        </Sheet>
      </div>
      <Tabs value={value} onValueChange={setValue} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="tab1">Today Tasks</TabsTrigger>
          <TabsTrigger value="tab2">Recordings Tasks</TabsTrigger>
          <TabsTrigger value="tab3">Air Clip Tasks</TabsTrigger>
        </TabsList>

        <TabsContents className="mt-2">
          <TabsContent value="tab1" className="p-4">
            <HomeSubTabMainPage />
          </TabsContent>
          <TabsContent value="tab2" className="p-4">
            <SubTabDemoCalendarPage />
          </TabsContent>
          <TabsContent value="tab3" className="p-4">
            <SubTabDemoCalendarPage />
          </TabsContent>
        </TabsContents>
      </Tabs>

      {/* BoardList Popup */}
      <Dialog open={isBoardListOpen} onOpenChange={setBoardListOpen}>
        <DialogContent className="max-w-[900px] bg-white/90 backdrop-blur-lg">
          {/* This will be your horizontal list layout */}
          <div className="flex gap-4 overflow-x-auto">
            {/* Example column */}
            <div className="min-w-[250px] bg-gray-100 p-4 rounded">
              <h4 className="font-semibold mb-2">Urgent Tasks</h4>
              {/* Task items go here */}
            </div>
            <div className="min-w-[250px] bg-gray-100 p-4 rounded">
              <h4 className="font-semibold mb-2">Recording Tasks</h4>
            </div>
            <div className="min-w-[250px] bg-gray-100 p-4 rounded">
              <h4 className="font-semibold mb-2">Air-Clip Tasks</h4>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
export default HomePage;
