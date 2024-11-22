declare module "@/components/common/Tab/WETab.jsx" {
  const WETab: React.FC<{
    tabs: string[];
    activeTab: number;
    setActiveTab: (index: number) => void;
    fontSize?: string;
  }>;
  export default WETab;
}
