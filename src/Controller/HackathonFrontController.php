<?php
namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

final class HackathonFrontController extends AbstractController
{
    #[Route('/proposer', name: 'app_hackathon_proposer', methods: ['GET','POST'])]
    public function proposer(Request $request): Response
    {
        // Ici, pas de traitement serveur complexe : on se concentre sur le wizard côté front.
        // On conserve un POST pour montrer la remontée finale des données.
        if ($request->isMethod('POST')) {
            try {
                $data = $request->request->all('hackathon'); // champs sous hackathon[...]
                // TODO (optionnel): valider et persister ou appeler l’API.
                $this->addFlash('success', 'Brouillon reçu (démo).');
                return $this->redirectToRoute('app_hackathon_proposer');
            } catch (Exception $e) {
                $this->addFlash('fail', 'Brouillon non reçu (démo).' . $e->getMessage() );
            }
        }
        return $this->render('hackathon/proposer.html.twig');
    }
}
