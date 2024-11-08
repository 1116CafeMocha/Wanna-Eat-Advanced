import React from "react";
import { Component } from "react";
import Chart from "react-apexcharts";
import theme from "../../../../styles/theme.ts";
import { DonutWrapperStyled } from "./WEDonut";

interface WEDonutProps {
  labels?: string[];
  series?: number[];
  colors?: string[];
  type?: "time" | "default";
}

interface WEDonutState {
  isWeb: boolean;
  options: ApexCharts.ApexOptions;
  series: number[];
}

class WEDonut extends Component<WEDonutProps, WEDonutState> {
  constructor(props: WEDonutProps) {
    super(props);

    const defaultColors = [
      theme.color.statisticsPink,
      theme.color.statisticsSkyBlue,
      theme.color.statisticsBlue,
      "#A29BFE",
      "#F4A79D",
    ];

    this.state = {
      isWeb: window.matchMedia("(min-width: 480px)").matches,
      options: {
        plotOptions: {
          pie: {
            donut: {
              size: "35%",
            },
          },
        },
        fill: {
          colors: props.colors || defaultColors,
        },
        legend: {
          show: false,
        },
        dataLabels: {
          enabled: true,
          formatter: (
            val: number,
            opts: { w: { config: { labels: string[] } }; seriesIndex: number }
          ) => {
            return opts.w.config.labels[opts.seriesIndex];
          },
          textAnchor: "middle",
          style: {
            fontWeight: theme.fontWeight.bold,
            colors: undefined,
          },
          background: {
            enabled: true,
            foreColor: "#fff",
            padding: 0,
            borderRadius: 0,
            borderWidth: 0,
            opacity: 0,
            dropShadow: {
              enabled: false,
            },
          },
          dropShadow: {
            enabled: false,
          },
        },
        labels: this.props.labels || ["금", "화", "월"],
      },
      series: this.props.series || [44, 55, 41],
    };
  }

  componentDidUpdate(prevProps: WEDonutProps) {
    if (
      prevProps.labels !== this.props.labels ||
      prevProps.series !== this.props.series
    ) {
      this.setState({
        options: {
          ...this.state.options,
          labels: this.props.labels || ["금", "화", "월"],
        },
        series: this.props.series || [44, 55, 41],
      });
    }
  }

  render() {
    const donutWidth = this.state.isWeb ? 230 : 120;

    const donutFontSize =
      this.props.type === "time"
        ? this.state.isWeb
          ? theme.fontSize.px10
          : theme.fontSize.px8
        : this.state.isWeb
        ? theme.fontSize.px13
        : theme.fontSize.px10;

    const dynamicOptions: ApexCharts.ApexOptions = {
      ...this.state.options,
      dataLabels: {
        ...this.state.options.dataLabels,
        style: {
          ...this.state.options.dataLabels?.style,
          fontSize: donutFontSize,
        },
      },
    };

    if (!this.props.labels || !this.props.series) {
      return <div>Loading...</div>;
    }

    return (
      <DonutWrapperStyled>
        <Chart
          options={dynamicOptions}
          series={this.state.series}
          type="donut"
          width={donutWidth}
        />
      </DonutWrapperStyled>
    );
  }
}

export default WEDonut;
