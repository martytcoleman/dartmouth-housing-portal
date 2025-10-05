"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { USER } from "@/data/seed";

type ContactInfoDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ContactInfoDialog({ open, onOpenChange }: ContactInfoDialogProps) {
  const [email, setEmail] = useState(USER.email);
  const [phone, setPhone] = useState(USER.phone);

  const handleSave = () => {
    // In a real app, this would save to backend
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>My On Campus Contact Information</DialogTitle>
          <DialogDescription>
            Update your contact information for housing-related communications.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="house">House Affiliation</Label>
            <Input
              id="house"
              value={USER.house}
              disabled
              className="bg-gray-50"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="rounded-lg bg-amber-50 p-3 border border-amber-200">
            <p className="text-sm text-amber-800">
              <strong>Note:</strong> Changes to contact information will be reflected
              across all Dartmouth systems within 24 hours.
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-green-700 hover:bg-green-800">
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

