/**
 * 项目数据
 * 存储所有展示项目的信息
 */

export interface Project {
  id: number;
  name: string;
  image: string;
  description: string;
  techStack: string;
  link: string;
}

export const projects: Project[] = [
  {
    id: 1,
    name: '济宁科技馆',
    image: '/kjg1.jpg',
    description: '海洋主题展区',
    techStack: '多媒体系统集成',
    link: 'https://www.sdstm.cn/',
  },
  {
    id: 2,
    name: '极氪汽车数据',
    image: '/tupian2.jpg',
    description: '主要是从事数据处理和标注',
    techStack: 'Excel',
    link: 'https://www.zeekrlife.com/home',
  },
];
