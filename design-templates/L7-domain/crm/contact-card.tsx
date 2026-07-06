// ContactCard · L7 业务组件 (CRM)
// 联系人卡片：头像+姓名+公司+标签+联系方式
// Token: {{primaryColor}} {{radiusCard}} {{fontSans}} {{hoverDuration}}

"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface ContactCardProps {
  name: string;
  company?: string;
  role?: string;
  email?: string;
  phone?: string;
  location?: string;
  tags?: string[];
  avatar?: string;
  onClick?: () => void;
  className?: string;
}

export function ContactCard({ name, company, role, email, phone, location, tags, avatar, onClick, className }: ContactCardProps) {
  return (
    <div onClick={onClick} className={cn("rounded-{{radiusCard}} border border-border bg-{{bgCard}} p-4 hover:shadow-sm transition-shadow duration-{{hoverDuration}} cursor-pointer font-{{fontSans}}", className)}>
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-{{primaryColor}}/10 border border-{{primaryColor}}/20 flex items-center justify-center text-{{primaryColor}} font-semibold text-sm shrink-0">
          {avatar ? <img src={avatar} alt={name} className="w-full h-full rounded-full object-cover" /> : name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[14px] font-semibold text-text-primary">{name}</div>
          {(company || role) && <div className="text-[12px] text-text-tertiary mt-0.5">{role}{role && company && " · "}{company}</div>}
          {tags && <div className="flex flex-wrap gap-1 mt-2">{tags.map(t => <span key={t} className="px-2 py-0.5 rounded-{{radiusButton}} bg-{{primaryColor}}/5 text-{{primaryColor}} text-[10px] font-medium">{t}</span>)}</div>}
          <div className="space-y-1 mt-2">
            {email && <div className="flex items-center gap-1.5 text-[11px] text-text-secondary"><Mail size={10} />{email}</div>}
            {phone && <div className="flex items-center gap-1.5 text-[11px] text-text-secondary"><Phone size={10} />{phone}</div>}
            {location && <div className="flex items-center gap-1.5 text-[11px] text-text-secondary"><MapPin size={10} />{location}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
