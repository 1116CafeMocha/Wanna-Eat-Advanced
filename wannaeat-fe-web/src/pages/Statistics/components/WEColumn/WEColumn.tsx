import React from "react";
import { Component } from "react";
import Chart from "react-apexcharts";
import { ColumnWrapperStyled } from "./WEColumn.ts";
import theme from "../../../../styles/theme.ts";

interface ColumnChartProps {
  isRevenue?: boolean;
  categories?: string[];
  series?: { name: string; data: number[] }[];
}

interface ColumnChartState {
  options: ApexCharts.ApexOptions;
  series: { name: string; data: number[] }[];
  maxValue: number;
}

class ColumnChart extends Component<ColumnChartProps, ColumnChartState> {
  constructor(props: ColumnChartProps) {
    super(props);

    const initialMaxValue = Math.max(...(props.series?.[0].data || [0]));

    this.state = {
      maxValue: initialMaxValue,
      options: {
        fill: {
          colors: [
            ({ value }: { value: number }) => {
              return value === initialMaxValue
                ? theme.color.primary
                : "#FFB199";
            },
          ],
        },
        chart: {
          height: 350,
          type: "bar",
          zoom: {
            enabled: false,
          },
        },
        plotOptions: {
          bar: {
            borderRadius: 10,
            dataLabels: {
              position: "top",
            },
            ...(props.categories && props.categories.length <= 7
              ? { columnWidth: "30%" }
              : {}),
          },
        },
        dataLabels: {
          enabled: true,
          //   formatter: (val: number) => {
          //     return this.props.isRevenue ? (val / 10000).toFixed(2) : val;
          //   },
          offsetY: -20,
          style: {
            fontSize: "12px",
            colors: ["#304758"],
          },
        },
        xaxis: {
          categories: this.props.categories || [],
          position: "bottom",
          axisBorder: {
            show: false,
          },
          axisTicks: {
            show: false,
          },
          crosshairs: {
            fill: {
              type: "gradient",
              gradient: {
                colorFrom: "#D8E3F0",
                colorTo: "#BED1E6",
                stops: [0, 100],
                opacityFrom: 0.4,
                opacityTo: 0.5,
              },
            },
          },
          labels: {
            // formatter: (val: string) => `${val}시`,
          },
          tooltip: {
            enabled: true,
          },
        },
        yaxis: {
          axisBorder: {
            show: false,
          },
          axisTicks: {
            show: false,
          },
          labels: {
            show: false,
            // formatter: (val: number) => {
            //   if (this.props.isRevenue) {
            //     return val >= 10000
            //       ? `${(val / 10000).toFixed(2)}만원`
            //       : `${val}원`;
            //   } else {
            //     return `${val}건`;
            //   }
            // },
          },
        },
        title: {
          text: "",
          floating: true,
          offsetY: 330,
          align: "center",
          style: {
            color: "#444",
          },
        },
      },
      series: this.props.series || [{ name: "", data: [] }],
    };
  }

  componentDidUpdate(prevProps: ColumnChartProps) {
    if (
      prevProps.categories !== this.props.categories ||
      prevProps.series !== this.props.series
    ) {
      const columnWidthOption =
        this.props.categories && this.props.categories.length <= 7
          ? { columnWidth: "30%" }
          : {};

      this.setState({
        options: {
          ...this.state.options,
          plotOptions: {
            ...this.state.options.plotOptions,
            bar: {
              ...this.state.options.plotOptions?.bar,
              ...columnWidthOption,
            },
          },
          xaxis: {
            ...this.state.options.xaxis,
            categories: this.props.categories || [],
          },
        },
        series: this.props.series || this.state.series,
      });
    }
  }

  render() {
    const columnHeight = this.props.isRevenue ? 210 : 230;

    if (!this.props.categories || !this.props.series) {
      return <div>Loading...</div>;
    }

    return (
      <ColumnWrapperStyled>
        <Chart
          options={this.state.options}
          series={this.state.series}
          type="bar"
          height={columnHeight}
        />
      </ColumnWrapperStyled>
    );
  }
}

export default ColumnChart;
