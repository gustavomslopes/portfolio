// Ícone e cor de marca de cada tecnologia (usados na grade de Competências).
// Cores oficiais das marcas; as muito escuras (que sumiriam no fundo preto)
// foram trocadas por uma variação clara ou por branco.
import {
  SiAndroid,
  SiC,
  SiClaude,
  SiCplusplus,
  SiCss,
  SiEspressif,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiSqlite,
  SiSwift,
} from 'react-icons/si'
import { FaJava, FaWindows } from 'react-icons/fa'
import { TbApi, TbBrandVscode, TbChartBar, TbSql } from 'react-icons/tb'
import { FiCode, FiCpu } from 'react-icons/fi'

export const techIcons = {
  Java: { icon: FaJava, color: '#ED8B00' },
  C: { icon: SiC, color: '#A8B9CC' },
  'C++': { icon: SiCplusplus, color: '#659AD2' },
  Python: { icon: SiPython, color: '#3776AB' },
  JavaScript: { icon: SiJavascript, color: '#F7DF1E' },
  'HTML/CSS': { icon: SiHtml5, color: '#E34F26' },
  HTML: { icon: SiHtml5, color: '#E34F26' },
  CSS: { icon: SiCss, color: '#663399' },
  Swift: { icon: SiSwift, color: '#F05138' },

  'Node.js': { icon: SiNodedotjs, color: '#5FA04E' },
  Express: { icon: SiExpress, color: '#FFFFFF' },
  React: { icon: SiReact, color: '#61DAFB' },
  SQL: { icon: TbSql, color: '#FFFFFF' },
  PostgreSQL: { icon: SiPostgresql, color: '#4169E1' },
  MySQL: { icon: SiMysql, color: '#4479A1' },
  SQLite: { icon: SiSqlite, color: '#0F80CC' },
  MongoDB: { icon: SiMongodb, color: '#47A248' },
  'APIs REST': { icon: TbApi, color: '#FFFFFF' },
  'Power BI': { icon: TbChartBar, color: '#F2C811' },

  'Git/GitHub': { icon: SiGit, color: '#F05032' },
  GitHub: { icon: SiGithub, color: '#FFFFFF' },
  Postman: { icon: SiPostman, color: '#FF6C37' },
  'VS Code': { icon: TbBrandVscode, color: '#007ACC' },
  'Claude Code': { icon: SiClaude, color: '#D97757' },

  Windows: { icon: FaWindows, color: '#0078D4' },
  'Noções de Linux': { icon: SiLinux, color: '#FCC624' },
  'Hardware básico': { icon: FiCpu, color: '#FFFFFF' },
  'Protótipos com ESP32': { icon: SiEspressif, color: '#E7352C' },
  Android: { icon: SiAndroid, color: '#3DDC84' },
}

/** Ícone + cor de uma tecnologia, com um ícone genérico se não houver. */
export function getTechIcon(name) {
  return techIcons[name] ?? { icon: FiCode, color: '#FFFFFF' }
}
