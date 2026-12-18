.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1905 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1905 demo
grafico:
	./bin/ara1905 grafico assets/grafico.svg
serve:
	./bin/ara1905 serve
assets:
	python3 tools/make_assets.py
check: test
	true
	./bin/ara1905 grafico /tmp/ara1905-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1905-grafico-check.svg
	./bin/ara1905 demo > /dev/null
	./bin/ara1905 plan exemplo/pratica.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
