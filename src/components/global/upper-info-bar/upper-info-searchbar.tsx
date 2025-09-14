"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import React from "react";

export default function SearchBar() {
  return (
    <div className="min-w-[60%] relative flex items-center border rounded-full bg-primary-90">
      <Button
        type="submit"
        size={"sm"}
        variant={"ghost"}
        className="absolute left-0 h-full rounded-l-none hover:rounded-full bg-transparent hover:bg-transparent"
      >
        <Search className="size-4" />
        <span className="sr-only">Search</span>
      </Button>
      <Input
        type="text"
        placeholder="Search by title"
        className="w-full flex-grow bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 pl-8 rounded-full"
      />
    </div>
  );
}
