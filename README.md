\# North Carolina Registered Nurse Workforce Analysis (2000–2025)



\## Project Overview



This independent healthcare data analytics project explores

the geographic distribution and historical trends of

registered nurses across North Carolina's 100 counties.



The objective is to identify disparities in nurse availability

and provide insights that can support healthcare workforce

planning and policy discussions.



\## Dataset



Source: North Carolina Health Professions Data System (HPDS),

Cecil G. Sheps Center for Health Services Research, UNC-Chapel Hill.



https://nchealthworkforce.unc.edu/interactive/supply/



\- Geographic coverage: 100 counties

\- Time period: 2000–2025

\- Processed records: 2,600

\- Measurement: Registered nurses per 10,000 residents



\## Tools and Technologies



\- Python, Pandas, Matplotlib

\- Jupyter Notebook

\- Tableau

\- JavaScript, HTML, CSS

\- Node.js and Express.js

\- Git and GitHub



\## Methodology



1\. Cleaned and validated the original CSV dataset.

2\. Transformed wide-format data into long-format records.

3\. Analyzed historical trends and county-level disparities.

4\. Created interactive Tableau dashboards and choropleth maps.

5\. Developed a Node.js REST API to filter workforce data.

6\. Built an interactive web application with dynamic benchmarks.



\## Key Findings



In 2025:



| Metric | Rate per 10,000 residents |

|---|---:|

| Average county rate | 84.37 |

| Highest rate — Orange County | 300.03 |

| Lowest rate — Gates County | 18.46 |



The analysis revealed considerable differences in registered

nurse availability across counties.



\## Project Screenshots



\### Healthcare Workforce Dashboard

!\[Healthcare Workforce Dashboard](screenshots/workforce\_dashboard.png)



\### Geographic Workforce Explorer

!\[Geographic Workforce Explorer](screenshots/county\_workforce\_map.png)



\### Interactive Web Application

!\[Interactive Web Application](screenshots/web\_application.png)





\## Interactive Web Application



The application allows users to select any county and year

and explore:



\- Registered nurse rate

\- Average county rate for the selected year

\- Difference from the average

\- Above-average or below-average status



\## How to Run the Project



1\. Download the registered nurse county provider-rate CSV

&#x20;  from the official data source above.

2\. Save it in the project root as

&#x20;  nc-supply-registered-nurses-county-provider-rate.csv.

3\. Run healthcare\_workforce\_analysis.ipynb to generate

&#x20;  the cleaned dataset.

4\. Open a terminal and run:



```bash

cd workforce-web-app

npm ci

node server.js

```



5\. Open http://127.0.0.1:3000 in your browser.



\## Limitations



The benchmark is the unweighted average of county rates,

not the population-weighted statewide rate.



Below-average availability does not independently establish

an official nursing shortage.



The original data and packaged Tableau workbooks are not

included pending confirmation of redistribution permissions.



\## Author



Lakshmi Prasanna Kalluri



Master of Science in Data Science

University of New Haven



This is an independent portfolio project and is not an

official UNC-Chapel Hill research product.

