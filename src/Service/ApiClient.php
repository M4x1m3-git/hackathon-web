<?php
namespace App\Service;
use RuntimeException;
use Symfony\Contracts\HttpClient\HttpClientInterface;
use Symfony\Component\HttpFoundation\RequestStack;

final class ApiClient
{
    public function __construct(
        private HttpClientInterface $http,
        private RequestStack $stack,
        private string $apiBase,
        private ?string $envToken = null,
    ) {}

    /**
     * TODO : retourner l'URL de base sans / final
     */
    private function base(): string
    {
        return rtrim($this->apiBase, '/');
    }

    /**
     * TODO : s'assurer que le path commence par un /
     */
    private function path(string $path): string
    {
        return '/' . ltrim($path, '/');
    }

    /**
     * Pour l'instant, pas d'authentification obligatoire
     * TODO : retourner un tableau vide []
     */
    private function authHeader(): array
    {
        return ['Authorization'=>"Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJpYXQiOjE3NjQ3NzI3MTMsImV4cCI6MTc2NDc3NjMxMywicm9sZXMiOlsiUk9MRV9VU0VSIl0sInVzZXJuYW1lIjoicmVmZXJlbnRAdGVzdDIuZnIifQ.oRQ1tq8BgYSvRBlJksyr8O4TGBvuSJKOHM3QjZA4bvbWc4dEFUMnJrh-ZZI-qHEZ30a8zd51ADWakZeL0cavCuqj3p1dCOySA1SbVH18FR2C05SHmZ2kTd0cQXP0PrVYyuWH6ZzGvHX7wuOfjJDF74AEgiYqG-HVHj9UivPLXLTDJXwiC1Mf_iKO7AN-fWGUuXAAD_tqt3iUsiDaHV8JXVobqA1lWGvzzFIWuY9xj9EW0gto13EQjMprh9SvKqsb6NGDfB0NV36Wrvyjp9a-CgM9qZVWdUw4f1iLInC8lUftwao5KnZ1SxWyW5hOsRWRk_neIC3J4anDEBq1XdFoog"];
    }

    /**
     * TODO : retourner un tableau avec Accept et Content-Type en JSON-LD
     */
    private function defaultHeaders(): array
    {
        return [
            'Accept' => 'application/ld+json',
            'Content-Type' => 'application/ld+json',
        ];
    }

    /**
     * TODO : fusionner headers + options HTTP de base (timeout, max_redirects)
     */
    private function opts(array $extra = []): array
    {
        return array_merge([
            'headers' => array_merge(
                $this->defaultHeaders(),
                $this->authHeader()
            ),
            'timeout' => 10,
            'max_redirects' => 3,
        ], $extra);
    }

    /**
     * TODO :
     * - construire l'URL complète
     * - appeler $this->http->request('GET', ...)
     * - vérifier le code HTTP
     * - retourner le tableau décodé
     */
    public function get(string $path, bool $withAuth = true): array
    {
        $url = $this->base() . $this->path($path);

        $response = $this->http->request('GET', $url, $this->opts());

        $status = $response->getStatusCode();
        if ($status >= 400) {
            throw new RuntimeException(
                "Erreur HTTP $status lors de l'appel GET $url"
            );
        }

        return $response->toArray(false);
    }
}
