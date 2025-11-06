import './App.css'
import { Chart } from 'react-google-charts'

export default function App() {
  const barData = [
    ['Categoria', 'Vendas'],
    ['Eletrônicos', 1000],
    ['Moda', 1170],
    ['Casa', 660],
    ['Esportes', 1030],
  ]

  const barOptions = {
    title: 'Vendas por Categoria',
    chartArea: { width: '70%' },
    hAxis: { title: 'Vendas', minValue: 0 },
    vAxis: { title: 'Categoria' },
    legend: { position: 'none' },
  }

  const lineData = [
    ['Mês', 'Receita'],
    ['Jan', 400],
    ['Fev', 460],
    ['Mar', 1120],
    ['Abr', 540],
    ['Mai', 650],
    ['Jun', 800],
  ]

  const lineOptions = {
    title: 'Receita Mensal',
    curveType: 'function',
    legend: { position: 'bottom' },
  }

  const pieData = [
    ['Canal', 'Participação'],
    ['Orgânico', 45],
    ['Pago', 26],
    ['Referência', 12],
    ['Direto', 17],
  ]

  const pieOptions = {
    title: 'Distribuição por Canal',
    pieHole: 0,
    legend: { position: 'right' },
  }

  return (
    <div className="container">
      <header>
        <h1>Dashboard de Exemplo</h1>
        <p>Gráficos com dados mockados usando Google Charts</p>
      </header>

      <section className="grid">
        <div className="card">
          <h2>Gráfico de Barra</h2>
          <Chart
            chartType="BarChart"
            width="100%"
            height="350px"
            data={barData}
            options={barOptions}
            loader={<div>Carregando gráfico...</div>}
          />
        </div>

        <div className="card">
          <h2>Gráfico de Linha</h2>
          <Chart
            chartType="LineChart"
            width="100%"
            height="350px"
            data={lineData}
            options={lineOptions}
            loader={<div>Carregando gráfico...</div>}
          />
        </div>

        <div className="card">
          <h2>Gráfico de Pizza</h2>
          <Chart
            chartType="PieChart"
            width="100%"
            height="350px"
            data={pieData}
            options={pieOptions}
            loader={<div>Carregando gráfico...</div>}
          />
        </div>
      </section>
    </div>
  )
}
