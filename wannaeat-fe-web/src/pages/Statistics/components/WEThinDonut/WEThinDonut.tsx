import React from "react";
import { Component } from "react";
import Chart from "react-apexcharts";
import theme from "../../../../styles/theme.ts";
import { DonutWrapperStyled } from "./WEThinDonut.ts";

interface WEThinDonutProps {
  labels?: string[];
  series?: number[];
  colors?: string[];
  type?: "time" | "gender" | "default";
}

interface WEThinDonutState {
  isWeb: boolean;
  options: ApexCharts.ApexOptions;
  series: number[];
}

class WEThinDonut extends Component<WEThinDonutProps, WEThinDonutState> {
  constructor(props: WEThinDonutProps) {
    super(props);

    const defaultColors = [
      theme.color.statisticsPink,
      theme.color.statisticsSkyBlue,
      theme.color.statisticsBlue,
      "#A29BFE",
      "#F4A79D",
    ];

    const totalSeries = (this.props.series || []).reduce(
      (acc, value) => acc + value,
      0
    );

    const maxIndex =
      this.props.series && this.props.series.length > 0
        ? this.props.series.indexOf(Math.max(...this.props.series))
        : -1;

    const maxLabel =
      maxIndex !== -1 && this.props.labels ? this.props.labels[maxIndex] : "";
    const maxPercentage =
      maxIndex !== -1
        ? ((this.props.series![maxIndex] / totalSeries) * 100).toFixed(1)
        : "0";

    const sortedData = (this.props.labels || [])
      .map((label, index) => ({
        label,
        value: this.props.series ? this.props.series[index] : 0,
      }))
      .sort((a, b) => b.value - a.value);

    const sortedLabels = sortedData.map((item) => item.label);
    const sortedSeries = sortedData.map((item) => item.value);

    this.state = {
      isWeb: window.matchMedia("(min-width: 480px)").matches,
      options: {
        plotOptions: {
          pie: {
            donut: {
              size: "70%",
              labels:
                this.props.type === "gender"
                  ? {
                      show: true,
                      total: {
                        show: true,
                        label: maxLabel,
                        formatter: () => `${maxPercentage}%`,
                      },
                    }
                  : {},
            },
          },
        },
        fill: {
          colors: (this.props.labels || []).map((label) => {
            if (label === "여성") {
              return "#8ED1FF";
            }
            if (label === "남성") {
              return "#FFCDEA";
            }
            return "#A29BFE";
          }),
        },
        legend: {
          show: false,
        },
        dataLabels: {
          enabled: props.type === "gender" ? false : true,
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
        labels: sortedLabels || ["A", "B", "C"],
        states: {
          hover: {
            filter: {
              type: "none",
            },
          },
        },
      },
      series: sortedSeries || [1, 2, 3],
    };
  }

  componentDidUpdate(prevProps: WEThinDonutProps) {
    if (
      prevProps.labels !== this.props.labels ||
      prevProps.series !== this.props.series
    ) {
      const totalSeries = (this.props.series || []).reduce(
        (acc, value) => acc + value,
        0
      );

      const maxIndex =
        this.props.series && this.props.series.length > 0
          ? this.props.series.indexOf(Math.max(...this.props.series))
          : -1;

      const maxLabel =
        maxIndex !== -1 && this.props.labels ? this.props.labels[maxIndex] : "";
      const maxPercentage =
        maxIndex !== -1
          ? ((this.props.series![maxIndex] / totalSeries) * 100).toFixed(1)
          : "0";

      const sortedData = (this.props.labels || [])
        .map((label, index) => ({
          label,
          value: this.props.series ? this.props.series[index] : 0,
        }))
        .sort((a, b) => b.value - a.value);

      const sortedLabels = sortedData.map((item) => item.label);
      const sortedSeries = sortedData.map((item) => item.value);

      this.setState({
        options: {
          ...this.state.options,
          plotOptions: {
            ...this.state.options.plotOptions,
            pie: {
              ...this.state.options.plotOptions?.pie,
              donut: {
                ...this.state.options.plotOptions?.pie?.donut,
                labels: {
                  show: true,
                  total: {
                    show: true,
                    label: maxLabel,
                    formatter: () => `${maxPercentage}%`,
                  },
                },
              },
            },
          },
          fill: {
            colors: (this.props.labels || []).map((label) => {
              if (label === "여성") {
                return "#8ED1FF";
              }
              if (label === "남성") {
                return "#FFCDEA";
              }
              return "#A29BFE";
            }),
          },
          labels: sortedLabels || ["A", "B", "C"],
        },
        series: sortedSeries || [1, 2, 3],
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

export default WEThinDonut;
