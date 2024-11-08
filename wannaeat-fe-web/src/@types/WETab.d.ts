declare module "@/components/common/WETab.jsx" {
  const WETab: React.FC<{
    tabs: string[];
    activeTab: number;
    setActiveTab: (index: number) => void;
  }>;
  export default WETab;
}
