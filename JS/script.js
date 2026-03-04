
// FAQ 下拉特效
document.addEventListener('DOMContentLoaded', function() {
	var faqRows = document.querySelectorAll('.faq-row');
	faqRows.forEach(function(row, idx) {
		row.addEventListener('click', function() {
			var answer = row.nextElementSibling;
			if (answer && answer.classList.contains('faq-answer')) {
				var isOpen = answer.style.display === 'table-row';
				// 關閉所有答案
				document.querySelectorAll('.faq-answer').forEach(function(a) {
					a.style.display = 'none';
				});
				// 展開/收合
				answer.style.display = isOpen ? 'none' : 'table-row';
			}
		});
	});
});
