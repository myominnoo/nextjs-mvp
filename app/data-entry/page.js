"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Card from "@/components/Card";
import { createClient } from "@/lib/supabase";

export default function DataEntry() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "",
    notes: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!formData.email.includes("@"))
      newErrors.email = "Enter a valid email";
    if (!formData.category) newErrors.category = "Please select a category";
    return newErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const foundErrors = validate();

    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      return;
    }

    const supabase = createClient();

    // Get the currently logged in user
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setErrors({ general: "You must be logged in to submit." });
      return;
    }

    // Save to database
    const { error } = await supabase.from("entries").insert({
      user_id: user.id,
      name: formData.name,
      email: formData.email,
      category: formData.category,
      notes: formData.notes,
    });

    if (error) {
      setErrors({ general: error.message });
      return;
    }

    setSubmitted(true);
    setErrors({});
  }

  function handleReset() {
    setFormData({ name: "", email: "", category: "", notes: "" });
    setSubmitted(false);
    setErrors({});
  }

  if (submitted) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Data Entry</h1>
        <Card>
          <div className="text-center py-8">
            <div className="text-5xl mb-4">✅</div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Entry Submitted!
            </h2>
            <p className="text-gray-500 mb-6">
              Your data has been recorded successfully.
            </p>
            <Button onClick={handleReset}>Add Another Entry</Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Data Entry</h1>

      <Card title="New Entry">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              placeholder="John Smith"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label>Category</Label>
            <Select
              value={formData.category}
              onValueChange={(value) =>
                setFormData({ ...formData, category: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sales">Sales</SelectItem>
                <SelectItem value="support">Support</SelectItem>
                <SelectItem value="feedback">Feedback</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            {errors.category && (
              <p className="text-red-500 text-sm">{errors.category}</p>
            )}
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">
              Notes <span className="text-gray-400">(optional)</span>
            </Label>
            <Textarea
              id="notes"
              placeholder="Any additional information..."
              rows={4}
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
            />
          </div>

          {errors.general && (
            <p className="text-red-500 text-sm">{errors.general}</p>
          )}

          {/* Submit */}
          <div className="flex gap-4 pt-2">
            <Button type="submit" className="flex-1">
              Submit Entry
            </Button>
            <Button type="button" variant="outline" onClick={handleReset}>
              Reset
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
