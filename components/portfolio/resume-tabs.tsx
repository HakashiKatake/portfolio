"use client";

import type { ReactNode } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { Download, ListTree } from "lucide-react";

export function ResumeTabs({ classic, interactive }: { classic: ReactNode; interactive: ReactNode }) {
  return (
    <Tabs.Root defaultValue="classic" className="resume-tabs">
      <Tabs.List className="resume-tabs-list" aria-label="Resume format">
        <Tabs.Tab className="resume-tab" value="classic"><Download size={17} aria-hidden="true" /> Classic</Tabs.Tab>
        <Tabs.Tab className="resume-tab" value="interactive"><ListTree size={17} aria-hidden="true" /> Interactive</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel className="resume-panel" value="classic">{classic}</Tabs.Panel>
      <Tabs.Panel className="resume-panel" value="interactive">{interactive}</Tabs.Panel>
    </Tabs.Root>
  );
}
