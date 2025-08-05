"use client";

import { useState } from "react";
import { Button } from "../../ui/button";
import { motion } from "motion/react";
import { Paperclip, Upload, File, Image, FileText } from "lucide-react";

interface FilesColumnProps {
  value: number;
  onChange: (value: number) => void;
}

export function FilesColumn({ value, onChange }: FilesColumnProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleFileUpload = () => {
    // Simulate file upload
    onChange(value + 1);
  };

  if (value === 0) {
    return (
      <Button
        variant="ghost"
        size="icon"
        className="w-8 h-8 text-muted-foreground hover:text-[var(--monday-blue)] hover:bg-[var(--monday-blue)]/10"
        onClick={handleFileUpload}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <motion.div
          animate={{ rotate: isHovered ? 15 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <Paperclip className="w-4 h-4" />
        </motion.div>
      </Button>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="flex items-center justify-center space-x-1 cursor-pointer group"
      onClick={handleFileUpload}
    >
      <div className="flex items-center space-x-1 px-2 py-1 rounded-lg bg-accent group-hover:bg-[var(--monday-blue)]/10 transition-colors">
        <Paperclip className="w-3 h-3 text-[var(--monday-blue)]" />
        <span className="text-sm font-medium text-[var(--monday-blue)]">{value}</span>
      </div>
    </motion.div>
  );
}