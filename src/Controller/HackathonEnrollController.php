<?php
namespace App\Controller;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\HttpFoundation\Response;

final class HackathonEnrollController extends AbstractController
{
    #[Route('/inscription', name: 'app_hackathon_inscription', methods: ['GET'])]
    public function inscription(): Response
    {
        // Les premières listes (Type, Thèmes) peuvent être servies directement.
        $themes = [
            ['id'=>1,'label'=>'IA / Data'],
            ['id'=>2,'label'=>'Green IT'],
            ['id'=>3,'label'=>'Cyber'],
        ];
        $plateformes = ['Zoom','Google Meet','Teams','Jitsi'];
//        https://geo.api.gouv.fr/communes?codeDepartement=44
        // Éventuellement, injecter la base API (si live)
        $apiBase = $_ENV['HACKATHON_API_BASE'] ?? null;


        return $this->render('hackathon/inscription.html.twig', [
            'themes' => $themes,
            'plateformes' => $plateformes,
            'api_base' => $apiBase,
            'villes' => $villes,
        ]);
    }
}
