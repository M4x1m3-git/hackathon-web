<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class ListeController extends AbstractController
{
    #[Route('/liste', name: 'app_liste')]
    public function index(): Response
    {
        return $this->render('liste/index.html.twig', [
            'users' => [
                [
                    'nom' => 'Alice',
                    'moyenne' => 15.2
                ],
                [
                    'nom' => 'Bob',
                    'moyenne' => 12.8
                ],
                [
                    'nom' => 'Charlie',
                    'moyenne' => 17.5
                ]
            ],
            'events' => [

            ]
        ]);
    }
}
