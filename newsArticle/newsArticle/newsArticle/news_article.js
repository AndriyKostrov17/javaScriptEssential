var xhr = new XMLHttpRequest();
var url = './news_article.json';

xhr.open('GET', url, true);
xhr.responseType = 'json';

xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300 && xhr.response) {
        var articles = xhr.response.articles;
        var newsDiv = document.getElementById('news');
        newsDiv.textContent = '';

        articles.forEach(function (article) {
            var articleDiv = document.createElement('div');
            articleDiv.classList.add('article');

            var title = document.createElement('h2');
            title.textContent = article.title;

            var description = document.createElement('p');
            description.textContent = article.description;

            var pointsHeader = document.createElement('h3');
            pointsHeader.textContent = 'Key Points:';

            var pointsList = document.createElement('ul');
            article.key_points.forEach(function (point) {
                var li = document.createElement('li');
                li.textContent = point;
                pointsList.appendChild(li);
            });

            var impactHeader = document.createElement('h3');
            impactHeader.textContent = 'Impact:';

            var impactList = document.createElement('ul');
            article.impact.forEach(function (item) {
                var li = document.createElement('li');
                li.textContent = item;
                impactList.appendChild(li);
            });

            articleDiv.appendChild(title);
            articleDiv.appendChild(description);
            articleDiv.appendChild(pointsHeader);
            articleDiv.appendChild(pointsList);
            articleDiv.appendChild(impactHeader);
            articleDiv.appendChild(impactList);

            newsDiv.appendChild(articleDiv);
        });
    }
};

xhr.send();