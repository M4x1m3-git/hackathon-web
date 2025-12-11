<?php

namespace App\Controller;

use App\Service\ApiClient;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class BaseController extends AbstractController
{
    #[Route('/', name: 'index')]
    public function index(ApiClient $api, RequestStack $stack): Response
    {
        try {
            // TODO 1 : appeler l’API pour récupérer la liste des hackathons
            $data = $api->get('/api/hackathons');
            // TODO 2 : extraire le tableau de hackathons
            $hackathons = array_values($data['member']) ?? [];
        } catch (\Throwable $e) {
            $hackathons = [];
            if ($stack->getSession()) {
                $this->addFlash('error', 'Impossible de récupérer les hackathons (API) : '.$e->getMessage());
            }
        }

        return $this->render('hackathon/index.html.twig', [
            'hackathons' => $hackathons,
        ]);
    }
}
