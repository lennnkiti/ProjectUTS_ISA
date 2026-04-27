<?php
// ========== Router Utama Aplikasi ==========

class App{
    private string $controller = 'Auth';
    private string $method = 'index';
    private array $params = [];

    public function __construct() {
        $url = $this -> parseUrl();

        //Tentukan controller dari URL segment 1
        // Misal URL: /auth/login -> controller = Auth
        if(!empty($url[0])) {
            $controllerName = ucfirst(strtolower($url[0]));
            $controllerFile = __DIR__ . '/../controllers/' . $controllerName . '.php';

            if (file_exists($controllerFile)) {
                $this -> controller = $controllerName;
                unset($url[0]);
            } else {
                $this -> notFount();
                return;
            }
        }
        // Load Conrtoller
        require_once __DIR__ . '/../controllers/' . $this -> controller . '.php';
        $this -> controller = new $this->controller();

        // tentukan method dari URL segment 2
        // Misal URL: /auth/login -> method = login
        if(!empty($url[1])) {
            if(method_exists($this -> controller, $url[1])) {
                $this -> method = $url[1];
                unset($url[1]);
            } else {
                $this -> notFount();
                return;
            }
        }

        // sisa url dibuat parameter
        $this -> params = !empty($url) ? array_values($url) : [];

        // Jalankan controller -> method(parameter)
        call_user_func_array([$this -> controller, $this -> method], $this -> params);
    }

    private function parseUrl(): array {
        if(isset($_GET['url'])) {
            return explode('/', filter_var(
                rtrim($_GET['url'], '/'),
                FILTER_SANITIZE_URL
            ));
        }
        return [];
    }

    private function notFound(): void{
        http_response_code(404);
        die('<h1>404 Not Found</h1>');
    }

}
?>